"""첫 3초 훅: 같은 얼굴에 '피해야 할 색 / 잘 맞는 색' 천을 위아래로 비교 → 진행자 등장.
비교 사진은 AI 생성 한 쌍(같은 사진에서 천 색만 교체, hook_src/). 2026-12-22.
단독 실행: python tools/hook_intro.py videos/w1_presenter  → hook_0-3s.mp4 (host_raw.mp4 앞 3초 소리 포함)"""
import subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
ROOT = Path(__file__).resolve().parent.parent
W, H, FPS = 1080, 1920, 30
CREAM, INK = (245, 239, 230), (43, 36, 32)
AVOID, BEST = (244, 208, 220), (31, 92, 92)  # 리포트: Avoid Icy Pink / Best Deep Teal
F = ROOT / 'public' / 'fonts'
serif = lambda n: ImageFont.truetype(str(F / 'InstrumentSerif-Regular.ttf'), n)
sans = lambda n: ImageFont.truetype(str(F / 'InstrumentSans-SemiBold.ttf'), n)
ease = lambda x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, x)))

def _draped(name):
    """videos/<편>/hook_src/{pink,teal}.png — 같은 사진에서 천 색만 바꾼 한 쌍(1:1). 위쪽을 잘라 반 화면에 맞춘다."""
    im = Image.open(SRC / f'{name}.png').convert('RGB').resize((W, W), Image.LANCZOS)
    return im.crop((0, 40, W, 40 + H // 2))
SRC = ROOT / 'videos' / 'w1_presenter' / 'hook_src'
TOP, BOT = None, None

def _pill(dr, x, y, text, bg, fg, k, f):
    tw = dr.textlength(text, font=f); a = int(255 * k); dy = int((1 - k) * 30)
    dr.rounded_rectangle((x, y + dy, x + tw + 72, y + dy + f.size + 40), (f.size + 40) // 2, fill=bg + (a,), outline=CREAM + (a,), width=4)
    dr.text((x + 36, y + dy + 14), text, font=f, fill=fg + (a,))

def _card(dr, cy, parts, f, k=1.0):
    """parts: [(글, 강조색 또는 None)] 한 줄. 크림 카드 가운데 정렬."""
    sp = dr.textlength(' ', font=f); ws = [dr.textlength(p, font=f) for p, _ in parts]; tw = sum(ws) + sp * (len(parts) - 1)
    x = (W - tw) / 2; h = f.size; a = int(255 * k)
    dr.rounded_rectangle((x - 46, cy - h * 0.62 + 8, x + tw + 46, cy + h * 0.72 + 8), 36, fill=(0, 0, 0, int(60 * k)))
    dr.rounded_rectangle((x - 50, cy - h * 0.62, x + tw + 50, cy + h * 0.72), 36, fill=CREAM + (a,))
    for (p, hl), w in zip(parts, ws):
        if hl:
            dr.rounded_rectangle((x - 12, cy - h * 0.40, x + w + 12, cy + h * 0.58), 14, fill=hl + (a,))
        dr.text((x, cy - h * 0.56), p, font=f, fill=((CREAM if hl == BEST else INK) + (a,)))
        x += w + sp

def intro_frame(t, host):
    """t<3.0 구간의 프레임. host: 같은 시각의 진행자 프레임(1080x1920 RGB)."""
    global TOP, BOT
    if TOP is None: TOP, BOT = _draped('pink'), _draped('teal')
    cmp_ = Image.new('RGB', (W, H)); top = TOP
    k1 = ease((t - 1.0) / 0.25)
    if k1 > 0:  # 딱지가 찍히면 '피해야 할 색' 쪽이 살짝 가라앉는다
        top = Image.blend(TOP, Image.new('RGB', TOP.size, (150, 142, 138)), 0.22 * k1)
    cmp_.paste(top, (0, 0)); cmp_.paste(BOT, (0, H // 2))
    dr = ImageDraw.Draw(cmp_, 'RGBA'); dr.rectangle((0, H // 2 - 4, W, H // 2 + 4), fill=CREAM + (255,))
    if k1 > 0:
        _pill(dr, 56, 610, 'Avoid', (120, 40, 60), CREAM, k1, sans(58))
        _pill(dr, 56, H // 2 + 610, 'Best', BEST, CREAM, ease((t - 1.15) / 0.25), sans(58))
    if t < 1.0:
        _card(dr, H // 2 - 62, [('Same face.', None)], serif(104)); _card(dr, H // 2 + 78, [('Which color looks', None), ('tired?', AVOID)], serif(104))
    else:
        k = ease((t - 1.0) / 0.2)
        _card(dr, H // 2 - 62, [("It's not your skin.", None)], serif(104), k); _card(dr, H // 2 + 78, [("It's", None), ('the color.', BEST)], serif(104), k)
    if t < 2.0: return cmp_
    fr = host.copy(); y = -int(H * ease((t - 2.0) / 0.45))  # 비교 화면이 위로 밀려 올라간다
    fr.paste(cmp_, (0, y)); dr = ImageDraw.Draw(fr, 'RGBA')
    _card(dr, 1400, [('Find yours —', None), ('free', BEST)], serif(110), ease((t - 2.25) / 0.25))
    return fr

if __name__ == '__main__':
    D = Path(sys.argv[1]); small = ImageFont.truetype(str(F / 'InstrumentSans-Regular.ttf'), 26); LABEL = 'AI-generated presenter and demo photo'
    src = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-t', '3', '-i', str(D / 'host_raw.mp4'), '-vf', f'fps={FPS},scale={W}:{H}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    out = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-t', '3', '-i', str(D / 'host_raw.mp4'), '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', str(D / 'hook_0-3s.mp4')], stdin=subprocess.PIPE)
    n = 0
    while True:
        b = src.stdout.read(W * H * 3)
        if len(b) < W * H * 3: break
        fr = intro_frame(n / FPS, Image.frombytes('RGB', (W, H), b)); dr = ImageDraw.Draw(fr, 'RGBA')
        b2 = dr.textbbox((0, 0), LABEL, font=small); dr.rounded_rectangle((24, 110, 48 + b2[2], 130 + b2[3]), 10, fill=CREAM + (215,)); dr.text((36, 116), LABEL, font=small, fill=INK + (255,))
        out.stdin.write(fr.tobytes()); n += 1
    out.stdin.close(); out.wait(); print('frames', n)
