#!/usr/bin/env python3
"""MT5 gold (XAU/USD) helper for Claude.

Talks to a running MetaTrader 5 terminal on Windows through the official
`MetaTrader5` Python package (pip install MetaTrader5).

Commands
  check                      terminal, account (demo/real), algo trading, gold symbol
  quote                      bid / ask / spread, today's range, ATR on M15 and H1
  plan buy|sell [options]    entry, stop, target and lot size -> trader/mt5_plan.json
  order --yes [--live]       sends the saved plan as a market order with SL/TP
  positions                  open gold positions
  close --yes [--ticket N]   closes gold positions (all of ours, or one ticket)

Safety
  * Nothing is sent without --yes.
  * A REAL account is refused unless --live is also given.
  * A plan older than --max-age seconds (default 120) or whose price has moved
    too far is refused: re-run `plan`.
  * Lot size is capped by risk per trade, max lots, free margin and the
    broker's volume limits. A stop too wide for your risk is refused, never
    shrunk below the broker minimum.
"""
import argparse
import datetime as dt
import json
import math
import sys
import time
from pathlib import Path

STATE_DIR = Path("trader")
PLAN_FILE = STATE_DIR / "mt5_plan.json"
LOG_FILE = STATE_DIR / "mt5_log.jsonl"
CONFIG_FILE = STATE_DIR / "mt5_config.json"
MAGIC = 260524
COMMENT = "claude-gold"

DEFAULT_CONFIG = {
    "symbol": "",                 # blank = auto-detect (XAUUSD, XAUUSD.m, GOLD...)
    "risk_pct": 1.0,              # default risk per trade, % of balance
    "max_risk_pct": 2.0,          # hard cap per trade
    "max_lots": 1.0,              # hard cap on volume
    "max_trades_per_day": 3,      # entries per server day placed by this tool
    "deviation_points": 30,       # max slippage for market orders
}

TIMEFRAMES = ["M1", "M5", "M15", "M30", "H1", "H4", "D1"]


def die(msg, code=2):
    print("ERROR: " + msg, file=sys.stderr)
    sys.exit(code)


def load_config():
    cfg = dict(DEFAULT_CONFIG)
    if CONFIG_FILE.exists():
        try:
            cfg.update(json.loads(CONFIG_FILE.read_text(encoding="utf-8")))
        except ValueError as e:
            die("%s is not valid JSON: %s" % (CONFIG_FILE, e))
    return cfg


def log(event):
    STATE_DIR.mkdir(exist_ok=True)
    event = dict(event, logged_at=dt.datetime.now(dt.timezone.utc).isoformat())
    with LOG_FILE.open("a", encoding="utf-8") as f:
        f.write(json.dumps(event) + "\n")


def load_mt5():
    try:
        import MetaTrader5 as mt5  # noqa: N813
    except ImportError:
        die("The MetaTrader5 package is not installed. On Windows run:  pip install MetaTrader5")
    return mt5


def connect(mt5, path=None):
    ok = mt5.initialize(path) if path else mt5.initialize()
    if not ok:
        die("Could not connect to the MT5 terminal (%s). Open MetaTrader 5, log in, and try again."
            % (mt5.last_error(),))


def account_kind(mt5, acc):
    if acc.trade_mode == mt5.ACCOUNT_TRADE_MODE_DEMO:
        return "DEMO"
    if acc.trade_mode == mt5.ACCOUNT_TRADE_MODE_CONTEST:
        return "CONTEST"
    return "REAL"


def find_symbol(mt5, wanted=""):
    if wanted:
        if mt5.symbol_info(wanted) is None:
            die("Symbol %r not found at this broker." % wanted)
        name = wanted
    else:
        cands = list(mt5.symbols_get("*XAU*USD*") or []) or list(mt5.symbols_get("*GOLD*") or [])
        if not cands:
            die("No gold symbol found. Set \"symbol\" in %s to your broker's name for XAU/USD." % CONFIG_FILE)
        names = [s.name for s in cands]
        name = "XAUUSD" if "XAUUSD" in names else sorted(names, key=lambda n: (len(n), n))[0]
    if not mt5.symbol_select(name, True):
        die("Could not add %s to Market Watch." % name)
    return name


def rates(mt5, sym, tf, count):
    r = mt5.copy_rates_from_pos(sym, getattr(mt5, "TIMEFRAME_" + tf), 0, count + 1)
    if r is None or len(r) < 2:
        die("No %s bars for %s (%s)." % (tf, sym, mt5.last_error()))
    return list(r)[:-1]  # drop the bar still forming


def atr(bars, n=14):
    trs = []
    for prev, cur in zip(bars, bars[1:]):
        h, l, pc = float(cur["high"]), float(cur["low"]), float(prev["close"])
        trs.append(max(h - l, abs(h - pc), abs(l - pc)))
    trs = trs[-n:]
    if not trs:
        die("Not enough bars for ATR.")
    return sum(trs) / len(trs)


def floor_step(x, step):
    return math.floor(x / step + 1e-9) * step


def step_decimals(step):
    s = ("%.10f" % step).rstrip("0")
    return len(s.split(".")[1]) if "." in s else 0


def fmt(x, digits):
    return ("%." + str(digits) + "f") % x


def session(args):
    mt5 = load_mt5()
    connect(mt5, args.terminal)
    cfg = load_config()
    sym = find_symbol(mt5, args.symbol or cfg["symbol"])
    return mt5, cfg, sym


# ---------------------------------------------------------------- commands

def cmd_check(args):
    mt5, cfg, sym = session(args)
    term, acc, info = mt5.terminal_info(), mt5.account_info(), mt5.symbol_info(sym)
    print("Terminal     : %s  (connected=%s)" % (term.name, term.connected))
    print("Algo Trading : %s" % ("ON" if term.trade_allowed else "OFF  <- press the Algo Trading button in MT5"))
    print("Account      : %s  %s  %s  server=%s" % (acc.login, account_kind(mt5, acc), acc.currency, acc.server))
    print("Balance      : %.2f   equity %.2f   free margin %.2f   leverage 1:%s"
          % (acc.balance, acc.equity, acc.margin_free, acc.leverage))
    print("Gold symbol  : %s  digits=%d  contract=%s  lots %s..%s step %s"
          % (sym, info.digits, info.trade_contract_size, info.volume_min, info.volume_max, info.volume_step))
    if info.trade_mode == mt5.SYMBOL_TRADE_MODE_DISABLED:
        print("WARNING: trading %s is disabled on this account." % sym)
    mt5.shutdown()


def cmd_quote(args):
    mt5, cfg, sym = session(args)
    info, tick = mt5.symbol_info(sym), mt5.symbol_info_tick(sym)
    d = info.digits
    day = rates(mt5, sym, "D1", 2)
    today = mt5.copy_rates_from_pos(sym, mt5.TIMEFRAME_D1, 0, 1)
    print("%s  bid %s  ask %s  spread %d points  (server time %s)"
          % (sym, fmt(tick.bid, d), fmt(tick.ask, d), round((tick.ask - tick.bid) / info.point),
             dt.datetime.fromtimestamp(tick.time, dt.timezone.utc).strftime("%Y-%m-%d %H:%M")))
    if today is not None and len(today):
        t = today[0]
        print("Today        : open %s  high %s  low %s" % (fmt(t["open"], d), fmt(t["high"], d), fmt(t["low"], d)))
    y = day[-1]
    print("Yesterday    : high %s  low %s  close %s" % (fmt(y["high"], d), fmt(y["low"], d), fmt(y["close"], d)))
    for tf in ("M15", "H1"):
        print("ATR(14) %-4s : %s" % (tf, fmt(atr(rates(mt5, sym, tf, 30)), d)))
    mt5.shutdown()


def trades_today(mt5, sym):
    now = time.time()
    start = dt.datetime.fromtimestamp(now, dt.timezone.utc).replace(hour=0, minute=0, second=0, microsecond=0)
    deals = mt5.history_deals_get(start, dt.datetime.fromtimestamp(now + 86400, dt.timezone.utc)) or []
    return sum(1 for x in deals if x.symbol == sym and x.magic == MAGIC and x.entry == mt5.DEAL_ENTRY_IN)


def cmd_plan(args):
    mt5, cfg, sym = session(args)
    acc, info, tick = mt5.account_info(), mt5.symbol_info(sym), mt5.symbol_info_tick(sym)
    d, point = info.digits, info.point
    buy = args.side == "buy"
    entry = tick.ask if buy else tick.bid
    spread = tick.ask - tick.bid

    # stop distance
    kind, _, val = args.stop.partition(":")
    if kind == "atr":
        a = atr(rates(mt5, sym, args.tf, 30))
        dist = float(val or 1.5) * a
        stop_note = "%.2f x ATR(14) %s = %s" % (float(val or 1.5), args.tf, fmt(dist, d))
    elif kind == "price":
        dist = (entry - float(val)) if buy else (float(val) - entry)
        stop_note = "price %s" % val
    elif kind == "usd":
        dist = float(val)
        stop_note = "$%s away" % val
    else:
        die("--stop must be atr:K, price:X or usd:X")
    if dist <= 0:
        die("The stop is on the wrong side of the entry (%s %s at %s)." % (args.side, sym, fmt(entry, d)))
    min_dist = max(info.trade_stops_level * point, spread * 2)
    if dist < min_dist:
        die("Stop is too tight: %s away, the minimum here is %s (stops level / spread)."
            % (fmt(dist, d), fmt(min_dist, d)))

    stop = round(entry - dist if buy else entry + dist, d)
    target = round(entry + args.rr * dist if buy else entry - args.rr * dist, d)
    otype = mt5.ORDER_TYPE_BUY if buy else mt5.ORDER_TYPE_SELL

    # risk money
    risk_pct = args.risk_pct if args.risk_pct is not None else cfg["risk_pct"]
    risk = args.risk if args.risk is not None else acc.balance * risk_pct / 100.0
    cap = acc.balance * cfg["max_risk_pct"] / 100.0
    if risk > cap + 1e-9:
        die("Risk %.2f %s is over your cap of %.1f%% (%.2f). Change max_risk_pct in %s if you mean it."
            % (risk, acc.currency, cfg["max_risk_pct"], cap, CONFIG_FILE))

    loss_1lot = mt5.order_calc_profit(otype, sym, 1.0, entry, stop)
    if loss_1lot is None:
        loss_1lot = -(dist / info.trade_tick_size) * info.trade_tick_value
    loss_1lot = abs(loss_1lot)

    step = info.volume_step
    raw = risk / loss_1lot
    lots = floor_step(raw, step)
    reason = "max loss per trade"
    for limit, why in ((cfg["max_lots"], "max_lots"), (info.volume_max, "broker max volume")):
        if lots > limit:
            lots, reason = floor_step(limit, step), why
    margin = mt5.order_calc_margin(otype, sym, lots, entry) if lots > 0 else 0.0
    if margin and margin > acc.margin_free * 0.9:
        lots = floor_step(lots * acc.margin_free * 0.9 / margin, step)
        reason = "free margin"
        margin = mt5.order_calc_margin(otype, sym, lots, entry) if lots > 0 else 0.0
    if lots < info.volume_min - 1e-9:
        die("Stop too wide for your risk: 1 minimum lot (%s) would lose %.2f %s at the stop, you allow %.2f. "
            "Use a closer stop or a bigger risk; the order is not shrunk."
            % (info.volume_min, loss_1lot * info.volume_min, acc.currency, risk))
    lots = round(lots, step_decimals(step))
    max_loss = loss_1lot * lots

    plan = {
        "symbol": sym, "side": args.side, "lots": lots, "entry": round(entry, d), "stop": stop,
        "target": target, "rr": args.rr, "stop_distance": round(dist, d), "stop_rule": stop_note,
        "max_loss": round(max_loss, 2), "max_gain": round(max_loss * args.rr, 2), "currency": acc.currency,
        "margin": round(margin or 0.0, 2), "sized_by": reason, "account": acc.login,
        "account_kind": account_kind(mt5, acc), "digits": d, "created": time.time(),
    }
    STATE_DIR.mkdir(exist_ok=True)
    PLAN_FILE.write_text(json.dumps(plan, indent=2), encoding="utf-8")
    log({"event": "plan", **plan})

    print("=" * 52)
    print(" %s %s %s lots   (%s account %s)" % (args.side.upper(), sym, lots, plan["account_kind"], acc.login))
    print(" Entry   ~ %s  (market)" % fmt(entry, d))
    print(" Stop      %s  (%s)" % (fmt(stop, d), stop_note))
    print(" Target    %s  (%sR)" % (fmt(target, d), args.rr))
    print(" Max loss  %.2f %s at the stop   gain at target %.2f" % (max_loss, acc.currency, max_loss * args.rr))
    print(" Margin    %.2f %s   free %.2f   sized by: %s" % (margin or 0.0, acc.currency, acc.margin_free, reason))
    print("=" * 52)
    print("Saved %s. Nothing was sent. To send it: order --yes" % PLAN_FILE)
    mt5.shutdown()


def filling(mt5, info):
    fm = info.filling_mode
    if fm & 1:
        return mt5.ORDER_FILLING_FOK
    if fm & 2:
        return mt5.ORDER_FILLING_IOC
    return mt5.ORDER_FILLING_RETURN


def send(mt5, request, what):
    chk = mt5.order_check(request)
    if chk is None or chk.retcode not in (0, mt5.TRADE_RETCODE_DONE):
        die("Broker check refused the %s: %s %s" % (what, getattr(chk, "retcode", None),
                                                     getattr(chk, "comment", mt5.last_error())))
    res = mt5.order_send(request)
    if res is None or res.retcode not in (mt5.TRADE_RETCODE_DONE, mt5.TRADE_RETCODE_PLACED):
        die("The %s failed: %s %s" % (what, getattr(res, "retcode", None), getattr(res, "comment", mt5.last_error())))
    return res


def guard_account(mt5, acc, args):
    term = mt5.terminal_info()
    if not term.trade_allowed:
        die("Algo Trading is OFF in MT5. Press the Algo Trading button in the toolbar, then retry.")
    kind = account_kind(mt5, acc)
    if kind == "REAL" and not args.live:
        die("This is a REAL money account (%s). Refused. Add --live only if you really mean to trade real money."
            % acc.login)
    return kind


def cmd_order(args):
    if not args.yes:
        die("Not sent. Add --yes after the user has said yes to this exact ticket.")
    if not PLAN_FILE.exists():
        die("No plan. Run `plan buy|sell` first.")
    plan = json.loads(PLAN_FILE.read_text(encoding="utf-8"))
    age = time.time() - plan["created"]
    if age > args.max_age:
        die("The plan is %d seconds old (limit %d). Run `plan` again for a fresh price." % (age, args.max_age))

    mt5, cfg, _ = session(args)
    sym = plan["symbol"]
    acc, info, tick = mt5.account_info(), mt5.symbol_info(sym), mt5.symbol_info_tick(sym)
    if acc.login != plan["account"]:
        die("The plan was made on account %s, MT5 is now on %s. Re-plan." % (plan["account"], acc.login))
    kind = guard_account(mt5, acc, args)
    n = trades_today(mt5, sym)
    if n >= cfg["max_trades_per_day"]:
        die("Already %d gold entries today (limit max_trades_per_day=%d)." % (n, cfg["max_trades_per_day"]))

    buy = plan["side"] == "buy"
    price = tick.ask if buy else tick.bid
    drift = (price - plan["entry"]) if buy else (plan["entry"] - price)
    if drift > 0.25 * plan["stop_distance"]:
        die("Price moved %s against the plan (more than 25%% of the stop). Re-plan." % fmt(drift, info.digits))
    if (buy and not plan["stop"] < price < plan["target"]) or (not buy and not plan["target"] < price < plan["stop"]):
        die("Price %s is no longer between the stop and the target. Re-plan." % fmt(price, info.digits))

    request = {
        "action": mt5.TRADE_ACTION_DEAL, "symbol": sym, "volume": float(plan["lots"]),
        "type": mt5.ORDER_TYPE_BUY if buy else mt5.ORDER_TYPE_SELL, "price": price,
        "sl": plan["stop"], "tp": plan["target"], "deviation": int(cfg["deviation_points"]),
        "magic": MAGIC, "comment": COMMENT, "type_time": mt5.ORDER_TIME_GTC,
        "type_filling": filling(mt5, info),
    }
    res = send(mt5, request, "order")
    log({"event": "order", "account_kind": kind, "request": request, "retcode": res.retcode,
         "order": res.order, "deal": res.deal, "price": res.price, "volume": res.volume})
    print("FILLED  %s %s %s lots at %s   SL %s  TP %s   order #%s  (%s)"
          % (plan["side"].upper(), sym, res.volume, fmt(res.price, info.digits),
             fmt(plan["stop"], info.digits), fmt(plan["target"], info.digits), res.order, kind))
    PLAN_FILE.unlink()
    mt5.shutdown()


def cmd_positions(args):
    mt5, cfg, sym = session(args)
    d = mt5.symbol_info(sym).digits
    pos = mt5.positions_get(symbol=sym) or []
    if not pos:
        print("No open %s positions." % sym)
    for p in pos:
        side = "BUY " if p.type == mt5.POSITION_TYPE_BUY else "SELL"
        print("#%s %s %s lots  open %s  now %s  SL %s  TP %s  P/L %.2f%s"
              % (p.ticket, side, p.volume, fmt(p.price_open, d), fmt(p.price_current, d),
                 fmt(p.sl, d), fmt(p.tp, d), p.profit, "" if p.magic == MAGIC else "  (not opened by Claude)"))
    mt5.shutdown()


def cmd_close(args):
    if not args.yes:
        die("Not closed. Add --yes after the user has said yes.")
    mt5, cfg, sym = session(args)
    if not mt5.terminal_info().trade_allowed:
        die("Algo Trading is OFF in MT5. Press the Algo Trading button, then retry.")
    info = mt5.symbol_info(sym)
    pos = mt5.positions_get(symbol=sym) or []
    if args.ticket:
        pos = [p for p in pos if p.ticket == args.ticket]
    elif not args.all:
        pos = [p for p in pos if p.magic == MAGIC]
    if not pos:
        die("No matching %s positions to close." % sym)
    for p in pos:  # closing is allowed on any account: getting out is never blocked
        tick = mt5.symbol_info_tick(sym)
        buy = p.type == mt5.POSITION_TYPE_BUY
        request = {
            "action": mt5.TRADE_ACTION_DEAL, "symbol": sym, "volume": p.volume, "position": p.ticket,
            "type": mt5.ORDER_TYPE_SELL if buy else mt5.ORDER_TYPE_BUY,
            "price": tick.bid if buy else tick.ask, "deviation": int(cfg["deviation_points"]),
            "magic": MAGIC, "comment": COMMENT + "-close", "type_time": mt5.ORDER_TIME_GTC,
            "type_filling": filling(mt5, info),
        }
        res = send(mt5, request, "close of #%s" % p.ticket)
        log({"event": "close", "ticket": p.ticket, "price": res.price, "volume": res.volume, "profit_before": p.profit})
        print("CLOSED #%s %s lots at %s  (P/L before close %.2f)" % (p.ticket, p.volume, fmt(res.price, info.digits), p.profit))
    mt5.shutdown()


def main(argv=None):
    ap = argparse.ArgumentParser(description="MT5 gold helper")
    ap.add_argument("--symbol", default="", help="broker symbol name, e.g. XAUUSD.m")
    ap.add_argument("--terminal", default=None, help="path to terminal64.exe if MT5 is not found")
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("check")
    sub.add_parser("quote")
    p = sub.add_parser("plan")
    p.add_argument("side", choices=["buy", "sell"])
    p.add_argument("--stop", default="atr:1.5", help="atr:K (default 1.5), price:X or usd:X")
    p.add_argument("--tf", default="M15", choices=TIMEFRAMES, help="ATR timeframe")
    p.add_argument("--rr", type=float, default=2.0, help="target in R (default 2)")
    p.add_argument("--risk", type=float, help="max loss in account currency")
    p.add_argument("--risk-pct", type=float, help="max loss as %% of balance")
    o = sub.add_parser("order")
    o.add_argument("--yes", action="store_true")
    o.add_argument("--live", action="store_true", help="allow a REAL account")
    o.add_argument("--max-age", type=int, default=120)
    sub.add_parser("positions")
    c = sub.add_parser("close")
    c.add_argument("--yes", action="store_true")
    c.add_argument("--ticket", type=int)
    c.add_argument("--all", action="store_true", help="also close gold positions not opened by Claude")
    args = ap.parse_args(argv)
    {"check": cmd_check, "quote": cmd_quote, "plan": cmd_plan, "order": cmd_order,
     "positions": cmd_positions, "close": cmd_close}[args.cmd](args)


if __name__ == "__main__":
    main()
