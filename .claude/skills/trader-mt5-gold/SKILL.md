---
name: trader-mt5-gold
description: >-
  Gold (XAU/USD) on MetaTrader 5. Connects to the user's running MT5 terminal
  on Windows through the official MetaTrader5 Python package, reads the live
  gold quote, spread, today's range and ATR, plans a buy or sell with a stop
  (ATR multiple, price or dollar distance) and a target in R, sizes the lot to
  the user's max loss and free margin, and sends a market order with SL/TP
  only after the user says yes. Demo accounts only unless the user explicitly
  allows real money. Also lists and closes gold positions. Use when the user
  says "gold", "XAUUSD", "XAU/USD", "دهب", "ذهب", "MT5", "MetaTrader",
  "اشتري دهب", "بيع دهب", "حجم اللوت", "كام لوت", "اقفل الصفقة", or wants to
  trade gold on MetaTrader 5.
argument-hint: "[check | quote | plan buy|sell | positions | close]"
---

# Gold on MetaTrader 5

Reply in the user's language (Egyptian Arabic if they write in Arabic).

The tool is `mt5_gold.py` in this skill's folder. It must run on the user's
**Windows** PC where MetaTrader 5 is open and logged in. If this session runs
in a Linux cloud container, it cannot reach MT5: say so, and ask the user to
either run Claude Code on the Windows PC or connect that PC to this session
(Remote Control in the Claude desktop app), then run the commands there.

## One-time setup (Windows)

1. Install 64-bit Python from python.org (tick "Add to PATH").
2. `pip install MetaTrader5`
3. Open MT5, log in (start with a **demo** account), and press the
   **Algo Trading** button in the toolbar so it is green.
4. Optional: `trader/mt5_config.json` to change the defaults:

```json
{"symbol": "", "risk_pct": 1.0, "max_risk_pct": 2.0, "max_lots": 1.0,
 "max_trades_per_day": 3, "deviation_points": 30}
```

Run `python mt5_gold.py check` first. It shows whether the account is DEMO or
REAL, whether Algo Trading is on, and the broker's gold symbol (XAUUSD,
XAUUSD.m, GOLD... it is auto-detected; `--symbol NAME` overrides).

## Commands

```
python mt5_gold.py check
python mt5_gold.py quote
python mt5_gold.py plan buy  [--stop atr:1.5|price:X|usd:X] [--tf M15] [--rr 2] [--risk 50 | --risk-pct 1]
python mt5_gold.py plan sell ...
python mt5_gold.py order --yes [--live]
python mt5_gold.py positions
python mt5_gold.py close --yes [--ticket N] [--all]
```

## The flow, every time

1. `quote`: show price, spread, today's high/low and ATR.
2. Agree the idea with the user: buy or sell, where the stop goes, the
   target in R, and the max loss. Defaults: stop 1.5 x ATR(14) on M15, target
   2R, risk 1% of balance.
3. `plan`: show the ticket exactly as printed (side, lots, entry, stop, target,
   max loss in money, margin, what limit decided the size). Nothing is sent.
4. Ask plainly: "Send this order? (yes / no)". Only after the user's own yes
   to **this** ticket, run `order --yes`. A yes to an earlier ticket does not
   count. The tool refuses a plan older than 2 minutes or one the price has run
   away from; then re-run `plan` and ask again.
5. Report the fill (price, lots, ticket number) and the SL/TP that are now on
   the position in MT5.

## Rules you never bend

- Never add `--yes` without the user's yes to the ticket on screen.
- Never add `--live` unless the user said, in this conversation, that they want
  to trade their REAL money account. Remind them once that gold moves fast and
  a 1-lot position moves about 100 units of account currency per $1 of gold
  price (contract 100 oz, check with `check`).
- Never widen a stop or remove SL/TP after entry to "give it room".
- Never raise `max_risk_pct`, `max_lots` or `max_trades_per_day` on your own.
- Closing is never blocked: `close --yes` works on demo and real.
- You give planning math, not financial advice. If asked "will gold go up",
  say you cannot know, and show the levels and the risk instead.

Every plan, order and close is appended to `trader/mt5_log.jsonl`.
