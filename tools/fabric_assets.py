"""PDF 리포트용 천 음영 지도를 만든다(2026-12-17).
흰 천 사진 → 밝기만 남긴 회색 지도. 브라우저가 이 지도에 사람마다 팔레트 색을 곱해 천 사진을 만든다
(lib/pdf/fabric.ts). 천 대부분이 정확히 그 hex 가 되도록 밝기를 천의 대표 밝기로 나눈다.
실행: python tools/fabric_assets.py <drape.png> <chip.png>
  → public/pdf/fabric-drape.jpg (전면 천, 알파 없음), public/pdf/fabric-chip.png (견본 한 장, 배경 투명)
python tools/fabric_assets.py --tint <hex> <kind> <out>  — 미리보기용으로 같은 계산을 로컬에서 한다
"""
import sys, pathlib
import numpy as np
from PIL import Image
from scipy import ndimage

OUT = pathlib.Path(__file__).resolve().parent.parent / "public" / "pdf"


def lum(img):
    a = np.asarray(img.convert("RGB"), np.float32) / 255
    return a @ np.array([0.299, 0.587, 0.114], np.float32)


def drape(src):
    im = Image.open(src)
    w, h = im.size
    # 휴대폰 표지 위쪽(390×460pt) 비율로 가운데를 자르고 2배 해상도
    tw, th = 780, 920
    s = max(tw / w, th / h)
    im = im.resize((round(w * s), round(h * s)), Image.LANCZOS)
    l, t = (im.width - tw) // 2, (im.height - th) // 2
    L = lum(im.crop((l, t, l + tw, t + th)))
    L = np.clip(L / np.percentile(L, 85), 0, 1)
    Image.fromarray((L * 255).astype(np.uint8), "L").save(OUT / "fabric-drape.jpg", quality=86)


def chip(src):
    im = Image.open(src).convert("RGB")
    L = lum(im)
    m = L > (np.percentile(L, 5) + 0.12)           # 배경(어두운 회갈색)보다 확실히 밝은 곳
    lab, n = ndimage.label(m)
    sizes = ndimage.sum(m, lab, range(1, n + 1))
    m = lab == (np.argmax(sizes) + 1)
    m = ndimage.binary_fill_holes(m)
    ys, xs = np.where(m)
    pad = 6
    box = (xs.min() - pad, ys.min() - pad, xs.max() + pad, ys.max() + pad)
    Lc = L[box[1]:box[3], box[0]:box[2]]
    mc = m[box[1]:box[3], box[0]:box[2]]
    # 접힘(낮은 주파수)은 지우고 올 짜임만 옅게 남긴다 — 견본이 여러 장 모이면 주름이 징그럽다(2026-12-17 사용자 지적)
    hp = Lc - ndimage.gaussian_filter(Lc, 4)
    Ln = np.clip(0.97 + hp * 0.7, 0, 1)
    alpha = ndimage.gaussian_filter(mc.astype(np.float32), 0.8)
    g = Image.fromarray((Ln * 255).astype(np.uint8), "L")
    a = Image.fromarray((alpha * 255).astype(np.uint8), "L")
    out = Image.merge("LA", (g, a))
    out.thumbnail((200, 200), Image.LANCZOS)
    out.save(OUT / "fabric-chip.png", optimize=True)


def tint(hexc, kind, out):
    """브라우저(lib/pdf/fabric.ts)와 같은 계산: 색 × 음영, 알파는 그대로."""
    src = OUT / ("fabric-drape.jpg" if kind == "drape" else "fabric-chip.png")
    im = Image.open(src)
    c = np.array([int(hexc.lstrip("#")[i:i + 2], 16) for i in (0, 2, 4)], np.float32) / 255
    if im.mode == "LA":
        g, a = im.split()
    else:
        g, a = im.convert("L"), None
    G = np.asarray(g, np.float32)[..., None] / 255
    rgb = Image.fromarray((G * c * 255).astype(np.uint8), "RGB")
    if a is not None:
        rgb.putalpha(a)
    rgb.save(out)


if __name__ == "__main__":
    if sys.argv[1] == "--tint":
        tint(sys.argv[2], sys.argv[3], sys.argv[4])
    else:
        OUT.mkdir(parents=True, exist_ok=True)
        drape(sys.argv[1])
        chip(sys.argv[2])
        for f in OUT.iterdir():
            print(f.name, f.stat().st_size)
