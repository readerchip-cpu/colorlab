"""진행자 영상(host_raw.mp4) + 실제 화면 캡처 → 세로 광고 한 편.
사용: python tools/build_presenter_ad.py videos/w1_presenter  (폴더에 host_raw.mp4, words.json 필요)
화면 캡처는 videos/_screens/ (bsk emulate iphone-14 로 찍은 1170px 폭 PNG). 2026-12-22."""
import json, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
Image.MAX_IMAGE_PIXELS = None
W, H, FPS = 1080, 1920, 30
D = Path(sys.argv[1]); S = Path(__file__).resolve().parent.parent / 'videos' / '_screens'
fb = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 64)
fs = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 50)
small = ImageFont.truetype(r'C:\Windows\Fonts\segoeui.ttf', 28)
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
        chunks.append((cur[0][0], cur[-1][1], ' '.join(x[2] for x in cur))); cur = []
if cur: chunks.append((cur[0][0], cur[-1][1], ' '.join(x[2] for x in cur)))
def cap_at(t):
    for i, (a, b, txt) in enumerate(chunks):
        nxt = chunks[i + 1][0] if i + 1 < len(chunks) else 99
        if a - 0.05 <= t < min(nxt, b + 0.6): return txt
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
mask = Image.new('L', (324, 576), 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, 323, 575), 36, fill=255)
src = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-i', str(D / 'host_raw.mp4'), '-vf', f'fps={FPS},scale={W}:{H}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
out = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', str(D / 'host_raw.mp4'), '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', str(D / 'ad_v2.mp4')], stdin=subprocess.PIPE)
n = 0
while True:
    b = src.stdout.read(W * H * 3)
    if len(b) < W * H * 3: break
    t = n / FPS; host = Image.frombytes('RGB', (W, H), b); pip = PIP[0] <= t < PIP[1]
    if pip:
        fr = screen(t).copy(); dr = ImageDraw.Draw(fr, 'RGBA')
        dr.rounded_rectangle((716, 1276, 1048, 1860), 40, fill=(255, 255, 255, 255)); fr.paste(host.resize((324, 576)), (720, 1280), mask)
    else: fr = host
    dr = ImageDraw.Draw(fr, 'RGBA'); c = CTA if t >= CTA_FROM else cap_at(t)
    if c:
        f, maxw = (fs, 620) if pip else (fb, 960); lines, cur = [], ''
        for w in c.split():
            if dr.textlength((cur + ' ' + w).strip(), font=f) > maxw and cur: lines.append(cur); cur = w
            else: cur = (cur + ' ' + w).strip()
        lines.append(cur); txt = '\n'.join(lines)
        bb = dr.multiline_textbbox((0, 0), txt, font=f, align='center', spacing=10); tw, th = bb[2] - bb[0], bb[3] - bb[1]
        x = (40 + (660 - tw) // 2) if pip else (W - tw) // 2; y = 1520 if pip else 1400
        dr.rounded_rectangle((x - 28, y - 20, x + tw + 28, y + th + 34), 22, fill=(20, 16, 14, 235))
        dr.multiline_text((x, y), txt, font=f, fill='white', align='center', spacing=10)
    b2 = dr.textbbox((0, 0), LABEL, font=small)
    dr.rounded_rectangle((24, 110, 24 + b2[2] + 24, 110 + b2[3] + 20), 10, fill=(20, 16, 14, 170)); dr.text((36, 116), LABEL, font=small, fill='white')
    out.stdin.write(fr.tobytes()); n += 1
out.stdin.close(); out.wait(); print('frames', n)
