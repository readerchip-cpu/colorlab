# -*- coding: utf-8 -*-
"""2일차 「눈이 시즌의 실마리다」 조립. python tools/build_w2_eyes.py [출력이름]
재료(videos/w2_eyes): shot0~3.mp4(Grok 진행자 샷), eyes/eye_*.png(Grok 스틸). 2026-12-23.
순서: 샷을 말이 끝나는 곳에서 잘라 이어 붙임(host_raw.mp4) → 낱말 시각 받아쓰기 → 화면 그리기."""
import json, re, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
D = ROOT / 'videos' / 'w2_eyes'
FONTS = ROOT / 'public' / 'fonts'
W, H, FPS = 1080, 1920, 30
fb = ImageFont.truetype(str(FONTS / 'InstrumentSerif-Regular.ttf'), 92)
ftitle = ImageFont.truetype(str(FONTS / 'InstrumentSerif-Regular.ttf'), 100)
ftag = ImageFont.truetype(str(FONTS / 'InstrumentSans-SemiBold.ttf'), 50)
fcta = ImageFont.truetype(str(FONTS / 'InstrumentSans-SemiBold.ttf'), 46)
small = ImageFont.truetype(str(FONTS / 'InstrumentSans-Regular.ttf'), 26)
CREAM, INK = (245, 239, 230), (43, 36, 32)
PAL = [(31, 92, 92), (109, 31, 46), (181, 83, 42), (201, 162, 39)]
LABEL = 'AI-generated presenter and photos'
CTA = 'Free quiz · colorlab.ai.kr'
SCRIPT = ["Your eyes already hint at your color season.",
          "Gold or amber flecks? You may lean warm. A gray, icy ring? You may lean cool.",
          "Soft and blended means muted colors. Sharp contrast means bright or deep ones.",
          "It's a hint, not a verdict. Skin and hair vote too. Take the free quiz. Link in bio."]
KEY = {'warm': PAL[2], 'cool': PAL[0], 'muted': PAL[1], 'bright': PAL[3], 'deep': PAL[1], 'hint': PAL[0], 'free': PAL[2], 'bio': PAL[0]}
CUT = {0: 3.2}
SPLIT = 800  # 위 눈 사진 / 아래 진행자 경계


def speech_end(p):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(p), '-af', 'silencedetect=noise=-30dB:d=0.3', '-f', 'null', '-'], capture_output=True, text=True).stderr
    starts = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', r)]
    ends = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', r)]
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(p)], capture_output=True, text=True).stdout)
    # 끝까지 이어지는 마지막 무음의 시작 = 말이 끝난 곳
    if starts and (len(ends) < len(starts) or ends[-1] > dur - 0.15):
        return min(dur, starts[-1] + 0.3)
    return dur


def make_host():
    # 샷0 은 대사 뒤에 Grok 이 지어낸 말이 붙어 있어(3.36초~) 'season' 끝에서 자른다
    cuts = [CUT.get(i) or speech_end(D / f'shot{i}.mp4') for i in range(4)]
    ins, fl = [], ''
    for i, c in enumerate(cuts):
        ins += ['-t', f'{c:.3f}', '-i', str(D / f'shot{i}.mp4')]
        fl += f'[{i}:v]fps={FPS},scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1[v{i}];[{i}:a]aresample=48000,afade=t=out:st={c - 0.07:.3f}:d=0.07[a{i}];'
    fl += ''.join(f'[v{i}][a{i}]' for i in range(4)) + 'concat=n=4:v=1:a=1[v][a]'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', fl, '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '16', '-c:a', 'aac', str(D / 'host_raw.mp4')], check=True)
    seg, t = [], 0
    for c in cuts:
        seg.append((t, t + c)); t += c
    return seg


def make_words(seg):
    from faster_whisper import WhisperModel
    m = WhisperModel('small', device='cpu', compute_type='int8')
    s, _ = m.transcribe(str(D / 'host_raw.mp4'), language='en', word_timestamps=True)
    heard = [(w.start, w.end, w.word.strip()) for x in s for w in x.words]
    words = []
    for (a, b), line in zip(seg, SCRIPT):  # 글자는 대본, 시각은 받아쓰기
        hs = [h for h in heard if a - 0.05 <= (h[0] + h[1]) / 2 < b + 0.05]
        sw = line.split()
        if len(hs) == len(sw):
            words += [[round(h[0], 2), round(h[1], 2), w] for h, w in zip(hs, sw)]
        else:  # 낱말 수가 다르면 구간 안에서 고르게 나눈다
            print('낱말 수 불일치:', len(hs), len(sw), [h[2] for h in hs])
            a0, b0 = (hs[0][0], hs[-1][1]) if hs else (a, b)
            tot = sum(len(w) for w in sw); t = a0
            for w in sw:
                d = (b0 - a0) * len(w) / tot; words.append([round(t, 2), round(t + d, 2), w]); t += d
    json.dump(words, open(D / 'words.json', 'w'))
    return words


def cover(im, w, h):
    k = max(w / im.width, h / im.height); im = im.resize((int(im.width * k) + 1, int(im.height * k) + 1))
    x, y = (im.width - w) // 2, (im.height - h) // 2
    return im.crop((x, y, x + w, y + h))


ease = lambda t: t * t * (3 - 2 * t)


def main():
    seg = make_host(); words = make_words(seg)
    print('구간', [(round(a, 2), round(b, 2)) for a, b in seg])
    names = ['eye_gold', 'eye_gray', 'eye_soft', 'eye_contrast']
    src_eyes = [Image.open(D / 'eyes' / f'{n}.png').convert('RGB') for n in names]
    strips = [cover(e, W, 480) for e in src_eyes]
    bigs = [cover(e, W, SPLIT) for e in src_eyes]
    tags = ['Gold flecks → warm', 'Gray ring → cool', 'Soft → muted', 'Contrast → bright / deep']
    # 위 눈 사진이 바뀌는 시각: 각 구간의 두 번째 문장 첫 낱말
    def second_sentence(si):
        ws = [w for w in words if seg[si][0] - 0.05 <= w[0] < seg[si][1]]
        for i, w in enumerate(ws[:-1]):
            if w[2][-1] == '.': return ws[i + 1][0] - 0.15  # 물음표는 같은 눈 설명의 중간이다
        return (seg[si][0] + seg[si][1]) / 2
    sw1, sw2 = second_sentence(1), second_sentence(2)
    cta_from = next(w[0] for w in words if w[0] >= seg[3][0] and w[2] == 'Take')
    chunks, cur = [], []
    for w in words:
        cur.append(w)
        if w[2][-1] in '.,?!' or len(cur) >= 4:
            chunks.append((cur[0][0], cur[-1][1], cur)); cur = []
    if cur: chunks.append((cur[0][0], cur[-1][1], cur))

    def cap_at(t):
        for i, (a, b, txt) in enumerate(chunks):
            nxt = chunks[i + 1][0] if i + 1 < len(chunks) else 99
            if a >= seg[1][0] - 0.05 and a - 0.05 <= t < min(nxt, b + 0.6): return i, txt

    name = sys.argv[1] if len(sys.argv) > 1 else 'ad_d2_v1.mp4'
    src = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-i', str(D / 'host_raw.mp4'), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    out = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', str(D / 'host_raw.mp4'),
                            '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', str(D / name)], stdin=subprocess.PIPE)
    n = 0
    while True:
        b = src.stdout.read(W * H * 3)
        if len(b) < W * H * 3: break
        t = n / FPS; host = Image.frombytes('RGB', (W, H), b)
        if t < seg[0][1]:  # 훅: 눈 4장 + 제목 카드
            fr = Image.new('RGB', (W, H), CREAM); z = 1 + 0.04 * t / seg[0][1]
            for i, s in enumerate(strips):
                zs = s.resize((int(W * z), int(480 * z))); x, y = (zs.width - W) // 2, (zs.height - 476) // 2
                fr.paste(zs.crop((x, y, x + W, y + 476)), (0, i * 480 + 2))
            dr = ImageDraw.Draw(fr, 'RGBA')
            lines = ['Your eyes hint', 'at your season']; lh = 108; tw = max(dr.textlength(l, font=ftitle) for l in lines)
            x0, y0 = (W - tw) / 2, 960 - lh - 6
            dr.rounded_rectangle((x0 - 44, y0 - 16, x0 + tw + 52, y0 + 2 * lh + 46), 36, fill=(0, 0, 0, 60))
            dr.rounded_rectangle((x0 - 48, y0 - 24, x0 + tw + 48, y0 + 2 * lh + 36), 36, fill=CREAM + (252,))
            for i, col in enumerate(PAL):
                dr.ellipse((x0 - 22 + i * 26, y0 - 37, x0 + 4 + i * 26, y0 - 11), fill=col + (255,), outline=CREAM + (255,), width=3)
            for i, l in enumerate(lines):
                lw = dr.textlength(l, font=ftitle); xx = (W - lw) / 2
                if i == 1:
                    pre = dr.textlength('at your ', font=ftitle); sw = dr.textlength('season', font=ftitle)
                    dr.rounded_rectangle((xx + pre - 10, y0 + lh + 18, xx + pre + sw + 10, y0 + lh + 116), 14, fill=PAL[0] + (255,))
                    dr.text((xx, y0 + lh), 'at your ', font=ftitle, fill=INK + (255,)); dr.text((xx + pre, y0 + lh), 'season', font=ftitle, fill=CREAM + (255,))
                else:
                    dr.text((xx, y0), l, font=ftitle, fill=INK + (255,))
        elif t < seg[2][1]:  # 위 눈 사진 + 아래 진행자
            ei = (0 if t < sw1 else 1) if t < seg[1][1] else (2 if t < sw2 else 3)
            fr = Image.new('RGB', (W, H), CREAM); fr.paste(bigs[ei], (0, 0))
            fr.paste(host.crop((0, 140, W, 140 + H - SPLIT - 8)), (0, SPLIT + 8))
            dr = ImageDraw.Draw(fr, 'RGBA'); tg = tags[ei]; tw = dr.textlength(tg, font=ftag)
            col = [PAL[2], PAL[0], PAL[1], PAL[3]][ei]
            dr.rounded_rectangle(((W - tw) / 2 - 36, SPLIT - 48, (W + tw) / 2 + 36, SPLIT + 48), 48, fill=col + (255,), outline=CREAM + (255,), width=6)
            dr.text(((W - tw) / 2, SPLIT - 32), tg, font=ftag, fill=(INK if sum(col) > 400 else CREAM) + (255,))
        else:
            fr = host
        dr = ImageDraw.Draw(fr, 'RGBA')
        if t >= cta_from:  # 끝 장면
            k = ease(min(1, (t - cta_from) / 0.4)); cy = 1330
            dr.rounded_rectangle((110, cy, W - 110, cy + 400), 48, fill=CREAM + (int(245 * k),))
            for i, col in enumerate(PAL):
                cx = W / 2 + (i - 1.5) * 84; r = 50 * ease(min(1, max(0, (t - cta_from - 0.08 * i) / 0.3)))
                dr.ellipse((cx - r, cy + 95 - r, cx + r, cy + 95 + r), fill=col + (255,))
            tw = dr.textlength('ColorLab', font=fb); dr.text(((W - tw) / 2, cy + 150), 'ColorLab', font=fb, fill=INK + (int(255 * k),))
            tw = dr.textlength(CTA, font=fcta); x = (W - tw) / 2
            dr.rounded_rectangle((x - 36, cy + 282, x + tw + 36, cy + 362), 40, fill=PAL[0] + (int(255 * k),))
            dr.text((x, cy + 292), CTA, font=fcta, fill=CREAM + (int(255 * k),))
        elif cap_at(t):
            ci, ws = cap_at(t); f = fb; sp = dr.textlength(' ', font=f)
            lines, cur, cw = [], [], 0
            for w in ws:
                ww = dr.textlength(w[2], font=f)
                if cur and cw + sp + ww > 860: lines.append((cur, cw)); cur, cw = [], 0
                cw = cw + (sp if cur else 0) + ww; cur.append((w, ww))
            lines.append((cur, cw)); lh = int(f.size * 1.12); tw = max(l[1] for l in lines); th = lh * len(lines)
            x0 = (W - tw) / 2; y0 = 1560 - (th - lh) / 2; px, py = 48, 30
            dr.rounded_rectangle((x0 - px + 4, y0 - py + 10, x0 + tw + px + 4, y0 + th + py + 18), 34, fill=(0, 0, 0, 50))
            dr.rounded_rectangle((x0 - px, y0 - py, x0 + tw + px, y0 + th + py + 8), 34, fill=CREAM + (250,))
            for li, (lw, w_) in enumerate(lines):
                x = x0 + (tw - w_) / 2; y = y0 + li * lh
                for w, ww in lw:
                    kw = w[2].strip('.,?!').lower(); col = KEY.get(kw)
                    if col:
                        dr.rounded_rectangle((x - 10, y + f.size * 0.16, x + ww + 10, y + f.size * 1.14), 14, fill=col + (255,))
                    dr.text((x, y), w[2], font=f, fill=(CREAM if col and sum(col) < 400 else INK) + (255,)); x += ww + sp
        b2 = dr.textbbox((0, 0), LABEL, font=small)
        dr.rounded_rectangle((24, 110, 24 + b2[2] + 24, 110 + b2[3] + 20), 10, fill=CREAM + (215,)); dr.text((36, 116), LABEL, font=small, fill=INK + (255,))
        out.stdin.write(fr.tobytes()); n += 1
    out.stdin.close(); out.wait(); print('frames', n, name)


if __name__ == '__main__':
    main()
