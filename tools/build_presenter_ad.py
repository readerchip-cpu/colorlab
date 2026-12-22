"""진행자 영상(host_raw.mp4) + 실제 화면 캡처 → 세로 광고 한 편.
사용: python tools/build_presenter_ad.py videos/w1_presenter  (폴더에 host_raw.mp4, words.json 필요)
화면 캡처는 videos/_screens/ (bsk emulate iphone-14 로 찍은 1170px 폭 PNG). 2026-12-22."""
import json, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, str(Path(__file__).resolve().parent))
from hook_intro import intro_frame
Image.MAX_IMAGE_PIXELS = None
W, H, FPS = 1080, 1920, 30
D = Path(sys.argv[1]); S = Path(__file__).resolve().parent.parent / 'videos' / '_screens'
FONTS = Path(__file__).resolve().parent.parent / 'public' / 'fonts'
fb = ImageFont.truetype(str(FONTS / 'InstrumentSerif-Regular.ttf'), 96)
fs = ImageFont.truetype(str(FONTS / 'InstrumentSerif-Regular.ttf'), 80)
fcta = ImageFont.truetype(str(FONTS / 'InstrumentSans-SemiBold.ttf'), 46)
small = ImageFont.truetype(str(FONTS / 'InstrumentSans-Regular.ttf'), 26)
CREAM, INK = (245, 239, 230), (43, 36, 32)
KEY = {'tired': None, 'phone': None, 'free': None, 'season': None, 'selfie': None, 'best': (31, 92, 92), 'worst': (244, 208, 220), 'bio': None}  # 문장당 강조 낱말(None=팔레트 순환)
HOOK_UNTIL = 3.0  # 이 앞은 hook_intro 가 그린다
PAL = [(31, 92, 92), (109, 31, 46), (181, 83, 42), (201, 162, 39)]  # 리포트 팔레트: 청록·버건디·러스트·머스터드
PIP = (4.4, 17.5)  # 이 구간은 화면이 전체, 진행자는 작은 창
CTA_FROM, CTA = 17.5, 'Free quiz · colorlab.ai.kr'
LABEL = 'AI-generated presenter and demo photo'

def fit(name):
    im = Image.open(S / name).convert('RGB'); return im.resize((W, int(im.height * W / im.width)))
words = json.load(open(D / 'words.json'))
chunks, cur = [], []
for w in words:
    cur.append(w)
    if w[2][-1] in '.,?!' or len(cur) >= 4:
        chunks.append((cur[0][0], cur[-1][1], cur)); cur = []
if cur: chunks.append((cur[0][0], cur[-1][1], cur))
def cap_at(t):
    for i, (a, b, txt) in enumerate(chunks):
        nxt = chunks[i + 1][0] if i + 1 < len(chunks) else 99
        if a >= HOOK_UNTIL and a - 0.05 <= t < min(nxt, b + 0.6): return i, txt
L = [fit('01_landing_Mustard.png'), fit('01_landing_Sky_blue.png'), fit('01_landing_Coral.png')]
Q = [fit('02_q1.png'), fit('02_q3.png'), fit('02_q6.png')]
R, LC, REP = fit('03_result.png'), fit('06_lightcheck.png'), fit('08_report_full.png')
s = W / 1170; Y_COVER, Y_SIDE, Y_PAL, Y_LIP = 0, 9750 * s, 11850 * s, 16900 * s
ease = lambda t: t * t * (3 - 2 * t)
def glide(t, t0, a, b, d=0.35): return a + (b - a) * ease(min(1, max(0, (t - t0) / d)))
def screen(t):
    if t < 8.1: return L[min(2, int((t - 4.4) / 1.24))].crop((0, 0, W, H))
    if t < 9.9: return Q[min(2, int((t - 8.1) / 0.6))].crop((0, 0, W, H))
    if t < 11.3: return R.crop((0, 0, W, H))
    if t < 12.8: return LC.crop((0, 0, W, H))
    if t < 13.5: y = Y_COVER
    elif t < 16.2: y = glide(t, 13.5, Y_COVER, Y_SIDE)
    elif t < 16.85: y = glide(t, 16.2, Y_SIDE, Y_PAL)
    else: y = glide(t, 16.85, Y_PAL, Y_LIP)
    return REP.crop((0, int(y), W, int(y) + H))
DOCK = Image.new('RGBA', (W, H - 1160), CREAM + (255,))  # 작은 창 구간: 아래쪽 받침(위는 서서히 투명)
DOCK.putalpha(Image.linear_gradient('L').resize((W, 110)).crop((0, 0, W, 110)).point(lambda v: v).resize((W, 110)).crop((0, 0, W, 110)).transpose(Image.FLIP_TOP_BOTTOM).transpose(Image.FLIP_TOP_BOTTOM) if False else Image.new('L', (W, H - 1160), 255))
_g = Image.linear_gradient('L').resize((W, 110)); _a = Image.new('L', (W, H - 1160), 255); _a.paste(_g, (0, 0)); DOCK.putalpha(_a)
mask = Image.new('L', (324, 576), 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, 323, 575), 36, fill=255)
src = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-i', str(D / 'host_raw.mp4'), '-vf', f'fps={FPS},scale={W}:{H}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
out = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', str(D / 'host_raw.mp4'), '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', str(D / (sys.argv[2] if len(sys.argv) > 2 else 'ad_v3.mp4'))], stdin=subprocess.PIPE)
n = 0
while True:
    b = src.stdout.read(W * H * 3)
    if len(b) < W * H * 3: break
    t = n / FPS; host = Image.frombytes('RGB', (W, H), b); pip = PIP[0] <= t < PIP[1]
    if pip:
        fr = screen(t).copy(); fr.paste(DOCK, (0, 1160), DOCK); dr = ImageDraw.Draw(fr, 'RGBA')
        dr.rounded_rectangle((716, 1276, 1048, 1860), 40, fill=(255, 255, 255, 255)); fr.paste(host.resize((324, 576)), (720, 1280), mask)
    elif t < HOOK_UNTIL: fr = intro_frame(t, host)
    else: fr = host
    dr = ImageDraw.Draw(fr, 'RGBA')
    if t >= CTA_FROM:  # 끝 장면: 팔레트 점 + 워드마크 + 주소
        k = ease(min(1, (t - CTA_FROM) / 0.4)); cy = 1330
        dr.rounded_rectangle((110, cy, W - 110, cy + 400), 48, fill=CREAM + (int(245 * k),))
        for i, col in enumerate(PAL):
            cx = W / 2 + (i - 1.5) * 84; r = 50 * ease(min(1, max(0, (t - CTA_FROM - 0.08 * i) / 0.3)))
            dr.ellipse((cx - r, cy + 95 - r, cx + r, cy + 95 + r), fill=col + (255,))
        tw = dr.textlength('ColorLab', font=fb); dr.text(((W - tw) / 2, cy + 150), 'ColorLab', font=fb, fill=INK + (int(255 * k),))
        tw = dr.textlength(CTA, font=fcta); x = (W - tw) / 2
        dr.rounded_rectangle((x - 36, cy + 282, x + tw + 36, cy + 362), 40, fill=PAL[0] + (int(255 * k),))
        dr.text((x, cy + 292), CTA, font=fcta, fill=CREAM + (int(255 * k),))
    elif t >= HOOK_UNTIL and cap_at(t):  # 크림색 카드 + 세리프, 지금 말하는 낱말에 팔레트 색 띠
        ci, ws = cap_at(t); f, maxw = (fs, 580) if pip else (fb, 860); sp = dr.textlength(' ', font=f)
        lines, cur, cw = [], [], 0
        for w in ws:
            ww = dr.textlength(w[2], font=f)
            if cur and cw + sp + ww > maxw: lines.append((cur, cw)); cur, cw = [], 0
            cw = cw + (sp if cur else 0) + ww; cur.append((w, ww))
        lines.append((cur, cw)); lh = int(f.size * 1.12); tw = max(l[1] for l in lines); th = lh * len(lines)
        x0 = (36 + (660 - tw) / 2) if pip else (W - tw) / 2; y0 = (1530 if pip else 1380) - (th - lh) / 2
        px, py = (34, 22) if pip else (48, 30)
        dr.rounded_rectangle((x0 - px + 4, y0 - py + 10, x0 + tw + px + 4, y0 + th + py + 18), 34, fill=(0, 0, 0, 50))
        dr.rounded_rectangle((x0 - px, y0 - py, x0 + tw + px, y0 + th + py + 8), 34, fill=CREAM + (250,))
        for i, col in enumerate(PAL):  # 카드 위 모서리의 팔레트 점
            dr.ellipse((x0 - px + 26 + i * 26, y0 - py - 13, x0 - px + 52 + i * 26, y0 - py + 13), fill=col + (255,), outline=CREAM + (255,), width=3)
        wi = 0
        for li, (lw, w_) in enumerate(lines):
            x = x0 + (tw - w_) / 2; y = y0 + li * lh
            for w, ww in lw:
                kw = w[2].strip('.,?!').lower(); on = kw in KEY
                col = (KEY[kw] or PAL[ci % 4]) if on else None
                if on:
                    dr.rounded_rectangle((x - 10, y + f.size * 0.16, x + ww + 10, y + f.size * 1.14), 14, fill=col + (255,))
                dr.text((x, y), w[2], font=f, fill=(CREAM if on and sum(col) < 400 else INK) + (255,)); x += ww + sp; wi += 1
    b2 = dr.textbbox((0, 0), LABEL, font=small)
    dr.rounded_rectangle((24, 110, 24 + b2[2] + 24, 110 + b2[3] + 20), 10, fill=CREAM + (215,)); dr.text((36, 116), LABEL, font=small, fill=INK + (255,))
    out.stdin.write(fr.tobytes()); n += 1
out.stdin.close(); out.wait(); print('frames', n)
