# -*- coding: utf-8 -*-
"""2일차(눈으로 보는 시즌) 재료 생성: 눈 근접 스틸 4장 + 진행자 샷 0·2·3. 이미 있는 파일은 건너뛴다.
python tools/w2_eyes_gen.py"""
import pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / "videos" / "w2_eyes"
sys.path.insert(0, str(ROOT.parent / "saida" / "tools"))
import grok_web as G  # noqa: E402

EYE = ("Extreme macro photograph of one single open human eye of an adult woman, filling the wide frame edge to edge, "
       "soft natural window daylight, no makeup, real skin texture, sharp focus on the iris, photorealistic. {d}")
EYES = {
    "eye_gold": "The iris is warm light brown hazel with clearly visible golden amber flecks around the pupil, warm golden-beige skin, brown lashes.",
    "eye_gray": "The iris is cool blue-gray with a distinct darker gray ring around its outer edge, cool fair pinkish skin, ash-brown lashes.",
    "eye_soft": "The iris is a soft muted gray-green that blends gently into a hazy edge, low contrast, light neutral skin, soft light-brown lashes and brow.",
    "eye_contrast": "The iris is very dark brown, almost black, in sharp contrast against a bright clear white of the eye, deep black lashes, clear skin.",
}

HOST = ("Vertical selfie video, photorealistic, soft window daylight. The woman is already speaking straight to the phone camera, "
        "her lips moving clearly with every word, friendly and relaxed, small natural head movements, her free hand makes one small gesture and stays low. "
        "Locked handheld selfie framing, chest-up, kept steady to the end. "
        "Audio: SHE speaks in English with a natural American accent in a warm, clear, conversational voice at an unhurried pace: \"{line}\" "
        "She says these lines once and stops with a small smile. Quiet room tone, no music. {dur} seconds, full-frame edge to edge.")
SHOTS = {
    "shot0": (6, "Your eyes already hint at your color season."),
    "shot2": (6, "Soft and blended means muted colors. Sharp contrast means bright or deep ones."),
    "shot3": (10, "It's a hint, not a verdict. Skin and hair vote too. Take the free quiz. Link in bio."),
}

for name, d in EYES.items():
    out = OUT / "eyes" / f"{name}.png"
    out.parent.mkdir(parents=True, exist_ok=True)
    if out.exists() and out.stat().st_size > 180_000:
        continue
    n = G.generate_stills(EYE.format(d=d), "16:9", "Quality 2.0", "×2", [str(out)])
    print(name, n, out.stat().st_size if out.exists() else 0, flush=True)

for name, (dur, line) in SHOTS.items():
    out = OUT / f"{name}.mp4"
    if out.exists():
        continue
    r = subprocess.run([sys.executable, str(ROOT / "tools" / "grok_shot.py"), str(OUT / "ref" / "host.png"), str(out), str(dur),
                        HOST.format(line=line, dur=dur)])
    print(name, "rc", r.returncode, flush=True)
