"""흰 천 스틸의 천만 골라 색을 입힌다(2026-12-17). 얼굴·머리·배경 픽셀은 그대로.
실행: python tools/drape_recolor.py <base.png> <out_dir> [밝기 하한] [채도 상한]
하한을 안 주면 양옆 배경의 밝기(99분위)+0.03 으로 사진마다 자동으로 잡는다. 채도 상한 기본 0.18.
천 = 아래쪽 가장자리에 이어진 흰 천(GrabCut). 접힌 그늘은 밝기 비율로 남긴다.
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


def drape_mask(rgb, lum_min=0.70, sat_max=0.18):
    """GrabCut 으로 천을 잡는다. 문턱값으로 '확실한 천'과 '확실한 배경·피부'만 씨앗으로 주고
    경계(그늘진 천, 조명 닿은 배경)는 색 분포로 가른다 — 사진마다 조명이 달라도 같은 코드로 된다."""
    import cv2
    a = rgb.astype(np.float32) / 255
    mx, mn = a.max(2), a.min(2)
    lum = a @ np.array([0.299, 0.587, 0.114], np.float32)
    sat = (mx - mn) / np.maximum(mx, 1e-3)
    h, w = lum.shape
    rows = np.arange(h)[:, None]

    def bottom_connected(m):
        lab, _ = ndimage.label(m)
        return np.isin(lab, list(set(np.unique(lab[-3:])) - {0}))

    core = bottom_connected(ndimage.binary_opening((lum > max(lum_min, 0.72)) & (sat < 0.10) & (rows > h * 0.35), iterations=2))
    core = ndimage.binary_erosion(core, iterations=4)
    loose = (lum > lum_min - 0.10) & (sat < sat_max) & (rows > h * 0.35)

    gc = np.full((h, w), cv2.GC_PR_BGD, np.uint8)
    gc[loose] = cv2.GC_PR_FGD
    gc[rows[:, 0] < h * 0.30] = cv2.GC_BGD               # 머리 위·배경
    gc[(sat > 0.24) | (lum < 0.22)] = cv2.GC_BGD          # 피부·머리카락
    gc[: int(h * 0.45), : int(w * 0.08)] = cv2.GC_BGD     # 양옆 배경
    gc[: int(h * 0.45), int(w * 0.92):] = cv2.GC_BGD
    gc[core] = cv2.GC_FGD

    k = 2  # 반 크기로 돌려 속도를 번다
    small = cv2.resize(rgb, (w // k, h // k), interpolation=cv2.INTER_AREA)
    gs = cv2.resize(gc, (w // k, h // k), interpolation=cv2.INTER_NEAREST)
    bgd, fgd = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
    cv2.grabCut(cv2.cvtColor(small, cv2.COLOR_RGB2BGR), gs, None, bgd, fgd, 6, cv2.GC_INIT_WITH_MASK)
    m = cv2.resize(((gs == cv2.GC_FGD) | (gs == cv2.GC_PR_FGD)).astype(np.uint8), (w, h), interpolation=cv2.INTER_NEAREST) > 0
    m &= ~((sat > 0.24) | (lum < 0.22))
    m = bottom_connected(m)
    m = ndimage.binary_closing(m, iterations=4)
    m = ndimage.binary_fill_holes(m)
    m = ndimage.binary_dilation(m, iterations=2)   # 목선의 흰 테두리까지 덮는다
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
    if len(sys.argv) > 3:
        lo = float(sys.argv[3])
    else:
        a = rgb.astype(np.float32) / 255
        H, W = a.shape[:2]
        side = np.concatenate([a[: int(H * .4), : int(W * .12)].reshape(-1, 3), a[: int(H * .4), int(W * .88):].reshape(-1, 3)])
        lo = float(np.percentile(side @ np.array([0.299, 0.587, 0.114], np.float32), 99)) + 0.03
    sm = float(sys.argv[4]) if len(sys.argv) > 4 else 0.18
    print(f"lum>{lo:.2f} sat<{sm:.2f}")
    m, lum = drape_mask(rgb, lo, sm)
    for name, hexcol in DRAPES.items():
        img = rgb if hexcol is None else recolor(rgb.astype(np.float32), m, lum, hexcol)
        Image.fromarray(img).save(out_dir / f"drape-{name}.webp", quality=86, method=6)
        print(name)
