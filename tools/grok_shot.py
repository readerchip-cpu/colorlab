# -*- coding: utf-8 -*-
"""진행자 말하는 샷 1개를 Grok Imagine 웹으로 뽑는다(스틸을 첫 프레임으로).
python tools/grok_shot.py <스틸.png> <출력.mp4> <길이초 6|10> "<프롬프트>"
생성은 saida/tools/grok_web.py(bsk, 번호표 대기열)를 거친다. 변형은 첫 번째 하나만 받는다."""
import pathlib, sys, time

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "saida" / "tools"))
import grok_web as G  # noqa: E402


def main():
    still, out, dur, prompt = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4]
    t, chk = G.prepare_video(prompt, [still], dur, "720p", "9:16", audio=True)
    print("점검:", chk, flush=True)
    r = G.submit_video(t)
    print("제출:", r, flush=True)
    if r["status"] != "ok":
        sys.exit("동시 생성 한도로 거부됨 — 잠시 뒤 다시")
    for i in range(120):
        time.sleep(5)
        st, final = G.poll_video(r["tab"], r["post"])
        if st == "lost":
            sys.exit("탭 유실")
        if st == "ready":
            saved = G.fetch_video(r["tab"], r["uid"], final, r["pre"], [out])
            if saved:
                print("저장:", saved, flush=True)
                G.close_tab(r["tab"])
                return
    sys.exit("10분 안에 완성 안 됨 — 탭은 열어 둠")


if __name__ == "__main__":
    main()
