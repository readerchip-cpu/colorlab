"""랜딩 시연 사진을 Grok 웹으로 뽑는다(2026-12-17).
히어로는 흰 천을 두른 인물 — 천 색은 drape_recolor.py 가 로컬에서 바꾼다(얼굴이 색마다 달라지지 않게).
실행: python tools/demo_photo.py <키> [태그]   키: hero, hero_w, autumn, spring, summer, swatch
(saida/tools/grok_web.py 사용, bsk 데몬 필요)
"""
import pathlib, sys

sys.path.insert(0, str(next(p for p in (pathlib.Path.home() / "Documents" / n for n in ("saida", "사이다참교육")) if p.exists()) / "tools"))   # 2026-12-17 폴더명 saida 로 통일(옛 이름도 찾음)
import grok_web as G  # noqa: E402

OUT = pathlib.Path(__file__).resolve().parent.parent / "docs" / "리포트" / "2026-12-17_디자인시안2" / "grok"
OUT.mkdir(parents=True, exist_ok=True)

LOOK = (
    "Photorealistic editorial beauty portrait for a magazine, vertical, 85mm lens, soft warm diffused daylight "
    "from the front left, realistic skin texture with natural pores, minimal makeup. "
)
BACKDROP = "Plain seamless studio backdrop in a medium warm taupe grey, clearly darker than the cloth. "

PROMPTS = {
    # 히어로: 흰 천 → 로컬에서 색만 바꿈. 배경은 천보다 어둡게(마스크가 천만 잡도록).
    "hero": LOOK + (
        "A Black woman in her late 20s with deep brown skin, natural black hair pulled back neatly into a low bun, "
        "soft genuine smile, looking straight into the camera, her face centered in the upper half of the frame. "
        "A large plain bright white cotton cloth is draped loosely around her shoulders and chest like a "
        "hairdresser's cape, covering everything below her neck and filling the lower half of the frame edge to "
        "edge with soft natural folds. " + BACKDROP
    ),
    # 히어로(백인): 한국 관심층 최대 집단(2026-12-17 조사). 흑인 모델 hero_a1 은 시즌 예시로 돌린다.
    "hero_w": LOOK + (
        "A white woman in her late 20s with light to medium skin, a few faint freckles, and medium brown hair "
        "pulled back neatly into a low bun, soft genuine smile, looking straight into the camera, her face "
        "centered in the upper half of the frame. A large plain bright white cotton cloth is draped loosely around "
        "her shoulders and chest like a hairdresser's cape, covering everything below her neck and filling the "
        "lower half of the frame edge to edge with soft natural folds. " + BACKDROP
    ),
    "autumn": LOOK + (
        "A fair-skinned woman in her early 30s with freckles and long wavy copper red hair, calm expression, "
        "looking into the camera, head and shoulders. A soft sage green fabric drape wrapped around her "
        "shoulders. " + BACKDROP
    ),
    "spring": LOOK + (
        "A Latina woman in her late 20s with warm medium skin and long dark brown hair, gentle smile, looking "
        "into the camera, head and shoulders. A warm terracotta orange fabric drape wrapped around her "
        "shoulders. " + BACKDROP
    ),
    "summer": LOOK + (
        "An East Asian woman in her mid 20s with light neutral skin and straight black shoulder length hair, calm "
        "expression, looking into the camera, head and shoulders. A soft lavender fabric drape wrapped around her "
        "shoulders. " + BACKDROP
    ),
    "swatch": (
        "Photorealistic overhead product photo, a fanned-out stack of about sixteen square fabric color swatches "
        "with pinked edges, in seasonal color analysis tones from warm terracotta, coral and mustard to sage, teal, "
        "navy, lavender, rose and plum, laid on a natural cream linen tablecloth, soft warm window daylight, gentle "
        "shadows, shallow depth of field. No text, no hands, no logos."
    ),
    # PDF 리포트용 천(2026-12-17): 흰 천을 찍고 사람마다 팔레트 색으로 다시 칠한다(lib/pdf/fabric).
    "fabric_drape": (
        "Photorealistic close-up photograph of a plain bright white matte cotton sateen cloth draped in soft "
        "flowing diagonal folds, the cloth fills the entire frame edge to edge, no background visible, soft "
        "directional window daylight from the upper left with gentle shadows in the folds. No text, no hands, "
        "no pattern, no logos."
    ),
    "fabric_chip": (
        "Photorealistic overhead product photo of one single square plain white cotton fabric swatch with "
        "pinked zigzag edges, lying flat with a very slight natural ripple, centered with wide empty margins, on a "
        "plain seamless medium taupe grey paper backdrop that is clearly darker than the cloth, soft even "
        "daylight, subtle woven texture visible. No text, no hands, no other objects."
    ),
}

RATIO = {"swatch": "16:9", "fabric_chip": "1:1"}

if __name__ == "__main__":
    key = sys.argv[1] if len(sys.argv) > 1 else "hero"
    tag = sys.argv[2] if len(sys.argv) > 2 else "a"
    ratio = RATIO.get(key, "9:16")
    outs = [str(OUT / f"{key}_{tag}{i}.png") for i in (1, 2)]
    n = G.generate_stills(PROMPTS[key], ratio, "Quality 2.0", "×2", outs)
    for o in outs[:n]:
        print(o, pathlib.Path(o).stat().st_size)
