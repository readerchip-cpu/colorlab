"""랜딩 시연 사진: Grok 웹으로 흰 천을 두른 인물 스틸을 뽑는다(2026-12-17).
천 색은 drape_recolor.py 가 로컬에서 바꾼다 — 얼굴이 색마다 달라지지 않게.
실행: python tools/demo_photo.py  (saida/tools/grok_web.py 사용, bsk 데몬 필요)
"""
import pathlib, sys

sys.path.insert(0, str(pathlib.Path.home() / "Documents" / "사이다참교육" / "tools"))
import grok_web as G  # noqa: E402

OUT = pathlib.Path(__file__).resolve().parent.parent / "docs" / "리포트" / "2026-12-17_디자인시안" / "grok"
OUT.mkdir(parents=True, exist_ok=True)

PROMPT = (
    "Photorealistic beauty studio portrait, vertical, 85mm lens, soft even daylight from the front. "
    "A YOUNG Korean woman, clearly in her mid 20s, natural skin with very light makeup, black hair pulled back "
    "neatly into a low bun, calm relaxed expression, looking straight into the camera, her face centered in the "
    "upper half of the frame. A large plain bright white cotton cloth is draped loosely around her shoulders and "
    "chest like a hairdresser's cape, covering everything below her neck and filling the lower half of the frame "
    "edge to edge with soft natural folds. Plain medium grey seamless studio backdrop. Realistic skin texture."
)

if __name__ == "__main__":
    tag = sys.argv[1] if len(sys.argv) > 1 else "a"
    outs = [str(OUT / f"base_{tag}{i}.png") for i in (1, 2)]
    n = G.generate_stills(PROMPT, "9:16", "Quality 2.0", "×2", outs)
    for o in outs[:n]:
        print(o, pathlib.Path(o).stat().st_size)
