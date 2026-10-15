"""Porsche car edit from 12 stills: neon trace, fly-in cards, wheel portal, whips, synced beat."""
import sys, os, wave, subprocess, cv2, numpy as np

IMG_DIR, OUT = sys.argv[1], sys.argv[2]
W, H, FPS = 1080, 1920, 30
BPM = 120
BEAT = 60 / BPM                      # 0.5 s
FPB = int(BEAT * FPS)                # 15 frames per beat
SRC_W, SRC_H = 768, 1376
K = max(W / SRC_W, H / SRC_H)
OFF_Y = (SRC_H * K - H) / 2
OFF_X = (SRC_W * K - W) / 2
BLUE = np.array([255, 170, 40], np.float32)   # BGR
RED = np.array([60, 40, 255], np.float32)
WHITE = np.array([255, 255, 255], np.float32)


def P(x, y):  # source coords -> output coords
    return x * K - OFF_X, y * K - OFF_Y


def load(n):  # photo n is file n+1
    im = cv2.imread(os.path.join(IMG_DIR, f'{n + 1}.jpg'))
    im = cv2.resize(im, (int(round(SRC_W * K)), int(round(SRC_H * K))), interpolation=cv2.INTER_LANCZOS4)
    y0, x0 = int(OFF_Y), int(OFF_X)
    im = im[y0:y0 + H, x0:x0 + W]
    lab = cv2.cvtColor(im, cv2.COLOR_BGR2LAB)
    l, a, b = cv2.split(lab)
    l = cv2.createCLAHE(clipLimit=1.6, tileGridSize=(8, 8)).apply(l)
    im = cv2.cvtColor(cv2.merge([l, a, b]), cv2.COLOR_LAB2BGR)
    hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV).astype(np.float32)
    hsv[..., 1] = np.clip(hsv[..., 1] * 1.15, 0, 255)
    im = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)
    bl = cv2.GaussianBlur(im, (0, 0), 2.5)
    return cv2.addWeighted(im, 1.45, bl, -0.45, 0)


IM = {n: load(n) for n in range(1, 13)}


def warp(img, scale=1.0, cx=W / 2, cy=H / 2, angle=0.0, tx=0.0, ty=0.0):
    M = cv2.getRotationMatrix2D((cx, cy), angle, scale)
    M[0, 2] += W / 2 - cx + tx
    M[1, 2] += H / 2 - cy + ty
    return cv2.warpAffine(img, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)


def ease(t): return t * t * (3 - 2 * t)
def ein(t): return t ** 3
def eout(t): return 1 - (1 - t) ** 3


def neon_layer(img, box, lo=50, hi=150):
    sx0, sy0 = P(box[0], box[1]); sx1, sy1 = P(box[2], box[3])
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    e = cv2.Canny(cv2.GaussianBlur(g, (5, 5), 0), lo, hi)
    m = np.zeros_like(e); m[int(sy0):int(sy1), int(sx0):int(sx1)] = 255
    e = cv2.dilate(cv2.bitwise_and(e, m), np.ones((3, 3), np.uint8)).astype(np.float32) / 255
    glow = cv2.GaussianBlur(e, (0, 0), 9) * 3 + cv2.GaussianBlur(e, (0, 0), 3) * 1.5 + e
    return np.clip(glow, 0, 1.4)[..., None], (sx0, sx1)


def bright_glow(img, thr=225, sigma=18):
    v = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)[..., 2]
    m = (v > thr).astype(np.float32)
    return np.clip(cv2.GaussianBlur(m, (0, 0), sigma) * 2.5, 0, 1)[..., None]


NEON1, NX1 = neon_layer(IM[1], (60, 590, 705, 885))
NEON2, NX2 = neon_layer(IM[2], (110, 470, 660, 825))
GLOW7 = bright_glow(IM[7], 235, 22)
def red_glow(img, sigma=14):
    b, g, r = cv2.split(img.astype(np.int16))
    m = ((r > 150) & (r - g > 70) & (r - b > 50)).astype(np.float32)
    return np.clip(cv2.GaussianBlur(m, (0, 0), sigma) * 3, 0, 1)[..., None]


GLOW3 = red_glow(IM[3])


def reveal(layer, xr, p):
    cut = xr[0] + (xr[1] - xr[0]) * p
    xs = np.arange(W, dtype=np.float32)
    m = np.clip((cut - xs) / 40 + 1, 0, 1)[None, :, None]
    return layer * m


def mblur(f, k, vertical=False):
    k = int(k)
    if k < 3: return f
    ker = np.ones((k, 1) if vertical else (1, k), np.float32) / k
    return cv2.filter2D(f, -1, ker)


def rgb_split(f, d):
    b, g, r = cv2.split(f)
    return cv2.merge([np.roll(b, -d, axis=1), g, np.roll(r, d, axis=1)])


def add(f, layer, color, s):
    return np.clip(f.astype(np.float32) + layer * color * s, 0, 255).astype(np.uint8)


def flash(f, s):
    return np.clip(f.astype(np.float32) * (1 - s) + 255 * s, 0, 255).astype(np.uint8) if s > 0 else f


def rounded_mask(w, h, r):
    m = np.zeros((h, w), np.uint8)
    cv2.rectangle(m, (r, 0), (w - r, h), 255, -1); cv2.rectangle(m, (0, r), (w, h - r), 255, -1)
    for cx, cy in ((r, r), (w - r, r), (r, h - r), (w - r, h - r)):
        cv2.circle(m, (cx, cy), r, 255, -1)
    return m


def card_over(bg, card_img, t, start=(0, -1500), angle0=-18):
    """card flies in from offscreen, grows to full frame by t=1"""
    s = 0.45 + 0.55 * eout(t)
    cw, ch = int(W * s), int(H * s)
    card = cv2.resize(card_img, (cw, ch))
    r = int(60 * (1 - t)) + 1
    m = rounded_mask(cw, ch, r)
    canvas = np.zeros((H, W, 3), np.uint8); mc = np.zeros((H, W), np.uint8)
    x0, y0 = (W - cw) // 2, (H - ch) // 2
    canvas[y0:y0 + ch, x0:x0 + cw] = card; mc[y0:y0 + ch, x0:x0 + cw] = m
    k = 1 - eout(t)
    M = cv2.getRotationMatrix2D((W / 2, H / 2), angle0 * k, 1.0)
    M[0, 2] += start[0] * k; M[1, 2] += start[1] * k
    canvas = cv2.warpAffine(canvas, M, (W, H)); mc = cv2.warpAffine(mc, M, (W, H))
    sh = cv2.GaussianBlur(mc, (0, 0), 30).astype(np.float32)[..., None] / 255
    out = bg.astype(np.float32) * (1 - 0.6 * sh)
    if k > 0.05: canvas = mblur(canvas, 40 * k, vertical=abs(start[1]) > abs(start[0]))
    mf = cv2.GaussianBlur(mc, (0, 0), 1.5).astype(np.float32)[..., None] / 255
    return np.clip(canvas * mf + out * (1 - mf), 0, 255).astype(np.uint8)


def portal(outer, inner, r, ring_s, c=(W // 2, H // 2)):
    m = np.zeros((H, W), np.uint8); cv2.circle(m, c, int(r), 255, -1)
    m = cv2.GaussianBlur(m, (0, 0), 2).astype(np.float32)[..., None] / 255
    f = inner.astype(np.float32) * m + outer.astype(np.float32) * (1 - m)
    ring = np.zeros((H, W), np.uint8); cv2.circle(ring, c, int(r), 255, 10)
    ring = cv2.GaussianBlur(ring, (0, 0), 6).astype(np.float32)[..., None] / 255
    return np.clip(f + ring * BLUE * 1.6 * ring_s, 0, 255).astype(np.uint8)


# ---------------------------------------------------------------- timeline
yy, xx = np.mgrid[0:H, 0:W]
vig = (1 - 0.3 * (((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2) / 2)[..., None].astype(np.float32)
silent = OUT + '.silent.mp4'


class Sink:
    def __init__(self):
        self.n, self.last = 0, None
        self.p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24',
                                   '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset',
                                   'medium', '-crf', '18', '-pix_fmt', 'yuv420p', silent], stdin=subprocess.PIPE)

    def append(self, f):
        self.last = f; self.n += 1
        self.p.stdin.write(np.clip(f * vig, 0, 255).astype(np.uint8).tobytes())

    def __len__(self): return self.n
    def __getitem__(self, i): return self.last

    def close(self): self.p.stdin.close(); self.p.wait()


frames = Sink()
cues = {'impact': [], 'whoosh': [], 'riser_end': None, 'drums': None, 'end_drums': None}


def beats(n): return int(n * FPB)
def now(): return len(frames) / FPS
def pulse(i):  # decaying envelope on every beat, i = global frame index
    return np.exp(-((i % FPB) / FPS) * 9)



SONG = sys.argv[3]
MASK_DIR = sys.argv[4]
B, K0 = 0.3727, 0.39
def kt(k): return K0 + k * B
DUR = 18.04
NF = int(DUR * FPS)


def piece(n):
    m = cv2.imread(os.path.join(MASK_DIR, f'mask{n}.png'), 0)
    cnts, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    m = np.zeros_like(m); cv2.drawContours(m, cnts, -1, 255, -1)          # fill holes
    m = cv2.resize(m, (int(round(SRC_W * K)), int(round(SRC_H * K))))
    y0, x0 = int(OFF_Y), int(OFF_X); m = m[y0:y0 + H, x0:x0 + W]
    m = cv2.erode(m, np.ones((3, 3), np.uint8))
    ys, xs = np.where(m > 127)
    a, b, c, d = ys.min(), ys.max(), xs.min(), xs.max()
    rgb = IM[n][a:b, c:d]
    alpha = cv2.GaussianBlur(m[a:b, c:d], (0, 0), 1.2)
    return rgb, alpha


PC = {n: piece(n) for n in (1, 2, 3, 4, 5)}


def comp_piece(f, n, width, cx, cy):
    rgb, al = PC[n]
    sc = width / rgb.shape[1]
    w, h = int(rgb.shape[1] * sc), int(rgb.shape[0] * sc)
    rgb = cv2.resize(rgb, (w, h)); al = cv2.resize(al, (w, h)).astype(np.float32) / 255
    x0, y0 = int(cx - w / 2), int(cy - h / 2)
    fx0, fy0, fx1, fy1 = max(0, x0), max(0, y0), min(W, x0 + w), min(H, y0 + h)
    if fx0 >= fx1 or fy0 >= fy1: return f
    f = f.astype(np.float32)
    # soft shadow
    sh = np.zeros((H, W), np.float32)
    sh[fy0:fy1, fx0:fx1] = al[fy0 - y0:fy1 - y0, fx0 - x0:fx1 - x0]
    sh = cv2.GaussianBlur(np.roll(sh, 25, axis=0), (0, 0), 25)[..., None]
    f *= 1 - 0.55 * sh
    a = al[fy0 - y0:fy1 - y0, fx0 - x0:fx1 - x0][..., None]
    f[fy0:fy1, fx0:fx1] = rgb[fy0 - y0:fy1 - y0, fx0 - x0:fx1 - x0] * a + f[fy0:fy1, fx0:fx1] * (1 - a)
    return np.clip(f, 0, 255).astype(np.uint8)


OFF = {'top': (0, -1.0), 'bottom': (0, 1.0), 'left': (-1.0, 0), 'right': (1.0, 0)}


def ov(n, width, rest, side, t_in, t_out, out_side=None):
    return dict(n=n, width=width, rest=rest, side=side, t_in=t_in, t_out=t_out, out=out_side or side)


def ov_pos(o, t):
    ENT, EXT = 0.30, 0.22
    if t < o['t_in'] or t > o['t_out'] + EXT: return None
    rx, ry = o['rest'][0] * W, o['rest'][1] * H
    if t < o['t_in'] + ENT:
        k = 1 - eout((t - o['t_in']) / ENT); dx, dy = OFF[o['side']]
    elif t > o['t_out']:
        k = ein((t - o['t_out']) / EXT); dx, dy = OFF[o['out']]
    else:
        k, dx, dy = 0, 0, 0
    return rx + dx * k * W * 1.3, ry + dy * k * H * 1.0, k



def zblur(f, amt, cx=W / 2, cy=H / 2):
    if amt < 0.01: return f
    acc = np.zeros_like(f, np.float32)
    for i in range(4):
        acc += warp(f, 1 + amt * i / 3, cx, cy)
    return (acc / 4).astype(np.uint8)


SEG = [
    dict(a=0.0, b=kt(3), img=1, s=(1.04, 1.08), tr='fade', zoom=(P(452, 805), 0.55, 4.0)),
    dict(a=kt(3), b=kt(6), img=8, s=(1.05, 1.0), tr='zin', zin=P(385, 725), zoom=(P(385, 725), 0.75, 0.5)),
    dict(a=kt(6), b=kt(10), img=2, s=(1.10, 1.04), tr='circle', zoom=(P(593, 627), 0.7, 4.0)),
    dict(a=kt(10), b=kt(12), img=7, s=(1.08, 1.02), tr='zin', zin=P(390, 720)),
    dict(a=kt(12), b=kt(14), img=9, s=(1.04, 1.08), tr='cut', zoom=(P(370, 690), 0.6, 4.0)),
    dict(a=kt(14), b=kt(16), img=6, s=(1.20, 1.06), tr='zin', zin=P(390, 700)),
    dict(a=kt(16), b=kt(19), img=4, s=(1.12, 1.12), dx=-50, tr='push_left', zoom=(P(578, 740), 0.6, 4.0)),
    dict(a=kt(19), b=kt(22), img=5, s=(1.08, 1.03), tr='zin', zin=P(380, 780),
         ovs=[ov(3, 1.15 * W, (0.5, 0.16), 'top', kt(20), kt(22) - 0.22)]),
    dict(a=kt(22), b=kt(24), img=3, s=(1.04, 1.08), tr='push_up', zoom=(P(384, 615), 0.55, 4.0)),
    dict(a=kt(24), b=kt(27), img=10, s=(1.10, 1.03), tr='zin', zin=P(400, 720)),
    dict(a=kt(27), b=kt(29), img=11, s=(1.04, 1.10), dx=25, tr='push_left'),
    dict(a=kt(29), b=kt(31), img=12, s=(1.10, 1.04), tr='cut'),
    dict(a=kt(31), b=kt(35), img=4, s=(1.10, 1.10), dx=40, tr='cut', zoom=(P(190, 730), 0.6, 2.2)),
    dict(a=kt(35), b=kt(39), img=1, s=(1.10, 1.04), tr='circle',
         ovs=[ov(2, 1.20 * W, (0.5, 0.17), 'top', kt(36.5), kt(38.5) - 0.22)]),
    dict(a=kt(39), b=kt(41), img=8, s=(1.08, 1.12), tr='cut', zoom=(P(385, 725), 0.6, 0.5)),
    dict(a=kt(41), b=kt(43), img=2, s=(1.10, 1.04), tr='circle', zoom=(P(175, 627), 0.6, 4.0)),
    dict(a=kt(43), b=kt(45), img=7, s=(1.08, 1.02), tr='zin', zin=P(390, 720)),
    dict(a=kt(45), b=DUR, img=1, s=(1.06, 1.14), tr='cut', fade_out=0.35),
]
TR, ZIN, CIRC = 0.22, 0.35, 0.42
rng_g = np.random.default_rng(3)
GRAIN = [(rng_g.standard_normal((H // 2, W // 2)) * 4).astype(np.float32) for _ in range(6)]


def finish(f, g):
    gr = cv2.resize(GRAIN[g % 6], (W, H))[..., None]
    return np.clip(f.astype(np.float32) + gr, 0, 255).astype(np.uint8)


def base(sg, t, extra=0.0):
    u = np.clip((t - sg['a']) / (sg['b'] - sg['a']), 0, 1)
    s = sg['s'][0] + (sg['s'][1] - sg['s'][0]) * u
    cx, cy = W / 2 + sg.get('dx', 0) * u, H / 2 + sg.get('dy', 0) * u
    if sg['tr'] == 'cut':
        s *= 1 + 0.045 * np.exp(-(t - sg['a']) / 0.06)
    zb = 0.0
    if sg['tr'] == 'zin' and t - sg['a'] < ZIN:          # emerge from a point: start zoomed in, pull out
        k = 1 - eout((t - sg['a']) / ZIN)
        zx, zy = sg['zin']
        cx += (zx - cx) * k; cy += (zy - cy) * k; s *= 1 + 3.0 * k
        zb = 0.12 * k
    if 'zoom' in sg and u > sg['zoom'][1]:               # dive into a point at the end
        k = (u - sg['zoom'][1]) / (1 - sg['zoom'][1])
        (zx, zy), _, amt = sg['zoom']
        cx += (zx - cx) * ease(k); cy += (zy - cy) * ease(k); s *= 1 + amt * k ** 3
        zb = max(zb, 0.10 * k ** 3 * min(1, amt / 2))
    if extra: s *= 1 + extra
    f = warp(IM[sg['img']], s, cx, cy)
    if zb: f = zblur(f, zb)
    for o in sg.get('ovs', []):
        p = ov_pos(o, t)
        if p: f = comp_piece(f, o['n'], o['width'], p[0], p[1])
    fo = sg.get('fade_out', 0)
    if fo and u > 1 - fo:
        f = (f.astype(np.float32) * (1 - ease((u - (1 - fo)) / fo))).astype(np.uint8)
    return f


DIRS = {'push_left': (-1, 0), 'push_right': (1, 0), 'push_up': (0, -1), 'push_down': (0, 1)}
yy_c, xx_c = np.mgrid[0:H, 0:W].astype(np.float32)
dist_c = np.sqrt((xx_c - W / 2) ** 2 + (yy_c - H / 2) ** 2)
for i in range(NF):
    t = i / FPS
    j = max(x for x in range(len(SEG)) if SEG[x]['a'] <= t)
    sg = SEG[j]
    f = base(sg, t)
    if sg['tr'] == 'fade' and t < 0.35:
        f = (f.astype(np.float32) * ease(t / 0.35)).astype(np.uint8)
    if sg['tr'] in DIRS and t - sg['a'] < TR and j > 0:
        p = ease((t - sg['a']) / TR); dx, dy = DIRS[sg['tr']]
        prev = base(SEG[j - 1], SEG[j - 1]['b'])
        inc = warp(f, 1, tx=-dx * W * (1 - p), ty=-dy * H * (1 - p))
        out = warp(prev, 1, tx=dx * W * p, ty=dy * H * p)
        inc_m = np.zeros((H, W), np.float32)
        ox, oy = -dx * W * (1 - p), -dy * H * (1 - p)
        x0, y0 = int(max(0, ox)), int(max(0, oy)); x1, y1 = int(min(W, W + ox)), int(min(H, H + oy))
        inc_m[y0:y1, x0:x1] = 1
        f = (inc * inc_m[..., None] + out * (1 - inc_m[..., None])).astype(np.uint8)
        f = mblur(f, 30 * np.sin(np.pi * p), vertical=dy != 0)
    if sg['tr'] == 'circle' and t - sg['a'] < CIRC and j > 0:
        p = (t - sg['a']) / CIRC
        prev = base(SEG[j - 1], SEG[j - 1]['b'], extra=0.6 * p)      # keep pushing into the wheel
        inner = warp(f, 1 + 0.35 * (1 - eout(p)))
        r = 230 + 1000 * ein(p) + 200 * p
        m = np.clip((r - dist_c) / 3, 0, 1)[..., None]
        edge = np.exp(-((dist_c - r) / 14) ** 2)[..., None] * 0.55      # soft dark tyre edge
        f = inner * m + prev * (1 - m)
        f = np.clip(f * (1 - edge), 0, 255).astype(np.uint8)
    frames.append(finish(f, i))
frames.close()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', silent, '-i', SONG, '-map', '0:v', '-map', '1:a',
                '-c:v', 'libx264', '-preset', 'slow', '-b:v', '9M', '-maxrate', '10M', '-bufsize', '20M',
                '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', OUT], check=True)
os.remove(silent)
print('done', NF / FPS)
