"""링크 미리보기(OG) 이미지 생성: public/og-image.png (1200x630, 영어).

예전 og-image.svg 는 한국어 글자를 썼는데 미리보기 서버에 한글 폰트가 없어 네모로 깨졌다.
PNG 로 직접 그려서 폰트 문제를 없앤다. 실행: python tools/make_og_image.py
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "public" / "fonts"
OUT = ROOT / "public" / "og-image.png"

INK, CREAM, FOG, LINE = "#2A1F1A", "#F5EFE7", "#6A5D55", "#E4D9CC"
W, H = 1200, 630

img = Image.new("RGB", (W, H), CREAM)
d = ImageDraw.Draw(img)
serif = lambda s: ImageFont.truetype(str(FONTS / "InstrumentSerif-Regular.ttf"), s)
sans = lambda s: ImageFont.truetype(str(FONTS / "InstrumentSans-Regular.ttf"), s)
sans_b = lambda s: ImageFont.truetype(str(FONTS / "InstrumentSans-SemiBold.ttf"), s)

X = 80
d.text((X, 70), "COLORLAB", font=sans_b(26), fill=INK, spacing=4)
d.text((X, 150), "Find the colors that", font=serif(84), fill=INK)
d.text((X, 240), "light up your face", font=serif(84), fill=INK)
d.text((X, 360), "Korean-style personal color analysis", font=sans(32), fill=FOG)
d.text((X, 402), "from a short quiz and one selfie.", font=sans(32), fill=FOG)

# 시즌별 색 칩: 봄·여름·가을·겨울 순서
chips = ["#F4A58A", "#F2C86B", "#E8B7C8", "#A9B8D6", "#C9A27E", "#8C4A2F", "#B5123E", "#1F2A44"]
r, gap, y = 30, 18, 520
for i, c in enumerate(chips):
    cx = X + r + i * (2 * r + gap)
    d.ellipse((cx - r, y - r, cx + r, y + r), fill=c, outline=LINE, width=3)

d.text((W - 80, 506), "colorlab.ai.kr", font=sans_b(30), fill=INK, anchor="ra")
d.line((X, 460, W - 80, 460), fill=LINE, width=2)

img.save(OUT, optimize=True)
print(OUT, OUT.stat().st_size)
