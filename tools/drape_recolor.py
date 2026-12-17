"""흰 천 스틸의 천만 골라 색을 입힌다(2026-12-17). 얼굴·머리·배경 픽셀은 그대로.
실행: python tools/drape_recolor.py <base.png> <out_dir>
천 = 아래쪽 가장자리에 이어진, 밝고 채도 낮은 영역. 접힌 그늘은 밝기 비율로 남긴다.
"""
import sys, pathlib
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

DRAPES = {  # 이름: hex — 사이트 팔레트와 같은 값
    "white": None,
    "coral": "#EE7A5E",
    "mustard": "#D9A441",
    "forest": "#2F5D46",
    "rose": "#C8507A",
    "sky": "#7FA7D9",
    "plum": "#6B2D5C",
    "orange": "#F26A1B",
}


def drape_mask(rgb):
    a = rgb.astype(np.float32) / 255
    mx, mn = a.max(2), a.min(2)
    lum = a @ np.array([0.299, 0.587, 0.114], np.float32)
    sat = (mx - mn) / np.maximum(mx, 1e-3)
    h = a.shape[0]
    cand = (lum > 0.70) & (sat < 0.10)   # 배경 회색은 0.53~0.62, 천은 0.77 이상
    cand[: int(h * 0.35)] = False
    cand = ndimage.binary_opening(cand, iterations=2)
    lab, _ = ndimage.label(cand)
    keep = set(np.unique(lab[-3:])) - {0}
    m = np.isin(lab, list(keep))
    m = ndimage.binary_closing(m, iterations=6)
    m = ndimage.binary_fill_holes(m)
    m = ndimage.binary_dilation(m, iterations=3)   # 목선의 흰 테두리까지 덮는다
    return m, lum


def recolor(rgb, m, lum, hexcol):
    col = np.array([int(hexcol[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
    ref = np.percentile(lum[m], 90)
    shade = np.clip(lum / ref, 0, 1.08)[..., None]
    lin = col ** 2.2 * shade ** 2.6           # 선형 공간에서 곱해 접힘 그늘을 살린다
    out = np.clip(lin ** (1 / 2.2), 0, 1) * 255
    soft = np.array(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.6)), np.float32)[..., None] / 255
    return (rgb * (1 - soft) + out * soft).astype(np.uint8)


if __name__ == "__main__":
    base, out_dir = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
    out_dir.mkdir(parents=True, exist_ok=True)
    rgb = np.array(Image.open(base).convert("RGB"))
    m, lum = drape_mask(rgb)
    for name, hexcol in DRAPES.items():
        img = rgb if hexcol is None else recolor(rgb.astype(np.float32), m, lum, hexcol)
        Image.fromarray(img).save(out_dir / f"drape-{name}.webp", quality=86, method=6)
        print(name)
