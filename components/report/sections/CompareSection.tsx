'use client';

import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import Link from 'next/link';
import {
  loadLocalPhoto,
  saveLocalPhoto,
  deleteLocalPhoto,
  findFaceLocally,
  type LocalPhoto,
} from '@/lib/photo/quality';
import type { ReportData, PhotoCheck } from '@/types/report';

/**
 * 비교 화면(필수 6번): 내 얼굴 둘레에 색을 대 보고 직접 판단한다.
 * 사진은 이 기기(IndexedDB)에서만 읽는다 — 서버로 보내지 않는다.
 */

interface Swatch { label: string; fill: string }
interface Preset { id: string; title: string; hint: string; swatches: Swatch[] }

const GOLD = 'linear-gradient(135deg,#9C7A2B 0%,#F3D27A 45%,#B8902F 100%)';
const SILVER = 'linear-gradient(135deg,#7D8791 0%,#E9EDF1 45%,#8F99A3 100%)';

function buildPresets(data: ReportData): Preset[] {
  const best = data.palette?.best ?? [];
  const worst = data.palette?.worst ?? [];
  const presets: Preset[] = [
    {
      id: 'tone',
      title: 'Warm vs Cool',
      hint: 'Same strength, different undertone. Which red makes your skin look clearer and less patchy?',
      swatches: [
        { label: 'Warm red (orange-based)', fill: '#E0533A' },
        { label: 'Cool red (blue-based)', fill: '#C0185A' },
      ],
    },
    {
      id: 'metal',
      title: 'Gold vs Silver',
      hint: 'Gold usually flatters warm undertones, silver cool ones.',
      swatches: [
        { label: 'Gold', fill: GOLD },
        { label: 'Silver', fill: SILVER },
      ],
    },
    {
      id: 'season',
      title: '4 seasons',
      hint: 'One typical color from each season. Notice which ones make shadows or redness stand out.',
      swatches: [
        { label: 'Spring · warm coral', fill: '#F4845F' },
        { label: 'Summer · soft rose', fill: '#C99BB5' },
        { label: 'Autumn · rust', fill: '#A9562B' },
        { label: 'Winter · royal blue', fill: '#1F3FBF' },
      ],
    },
    {
      id: 'depth',
      title: 'Light vs Deep',
      hint: 'Does a light color brighten you, or does a deep one give you definition?',
      swatches: [
        { label: 'Light (soft ivory pink)', fill: '#EEDAD3' },
        { label: 'Deep (dark plum brown)', fill: '#3F2A30' },
      ],
    },
    {
      id: 'chroma',
      title: 'Bright vs Muted',
      hint: 'Same hue, different intensity. Does the vivid one wear you, or wake you up?',
      swatches: [
        { label: 'Bright teal', fill: '#00A3A3' },
        { label: 'Muted teal', fill: '#6E9896' },
      ],
    },
  ];
  if (best[0] && worst[0]) {
    presets.unshift({
      id: 'mine',
      title: 'Your best vs avoid',
      hint: 'Your top color next to one we suggest avoiding. Tap any color in your palette below to try it on the left.',
      swatches: [
        { label: `Best: ${best[0].name}`, fill: best[0].hex },
        { label: `Avoid: ${worst[0].name}`, fill: worst[0].hex },
      ],
    });
  }
  return presets;
}

/** 얼굴 둘레를 정사각형으로 잘라 data URL 로 만든다 */
async function cropFace(photo: LocalPhoto): Promise<string> {
  const url = URL.createObjectURL(photo.blob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = url;
    });
    const W = img.naturalWidth, H = img.naturalHeight;
    const f = photo.face ?? { x: 0.25, y: 0.15, w: 0.5, h: 0.5 };
    const cx = (f.x + f.w / 2) * W;
    const cy = (f.y + f.h / 2) * H - f.h * H * 0.08; // 이마·머리선이 조금 더 보이게
    const side = Math.min(Math.max(f.w * W, f.h * H) * 1.55, W, H);
    const sx = Math.max(0, Math.min(W - side, cx - side / 2));
    const sy = Math.max(0, Math.min(H - side, cy - side / 2));
    const out = 480;
    const canvas = document.createElement('canvas');
    canvas.width = out; canvas.height = out;
    canvas.getContext('2d')!.drawImage(img, sx, sy, side, side, 0, 0, out, out);
    return canvas.toDataURL('image/jpeg', 0.9);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function DrapePanel({ face, swatch, small }: { face: string; swatch: Swatch; small?: boolean }) {
  return (
    <figure className="min-w-0">
      <div
        className="relative aspect-square w-full overflow-hidden rounded-2xl"
        style={{ background: swatch.fill }}
      >
        {/* 얼굴 둘레를 색이 감싸도록: 원형 얼굴 + 아래쪽(목·어깨 자리)까지 색 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={face}
          alt=""
          className="absolute left-1/2 top-[8%] w-[68%] -translate-x-1/2 rounded-full object-cover"
          style={{ aspectRatio: '1 / 1' }}
        />
      </div>
      <figcaption className={`mt-1.5 text-center ${small ? 'text-[11px]' : 'text-xs'} text-gray-600 dark:text-gray-300`}>
        {swatch.label}
      </figcaption>
    </figure>
  );
}

const CONF_STYLE: Record<PhotoCheck['confidence'], { label: string; cls: string }> = {
  high:   { label: 'High confidence',   cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  medium: { label: 'Medium confidence', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
  low:    { label: 'Low confidence',    cls: 'bg-red-50 text-red-600 border-red-200' },
};

function PhotoCheckCard({ check, sessionId, typeName }: { check: PhotoCheck; sessionId: string; typeName: string }) {
  if (check.agreement === 'none' || check.photos.length === 0) return null;
  const style = CONF_STYLE[check.confidence];
  const summary =
    check.confidence === 'high'
      ? `Your photo${check.photos.length > 1 ? 's agree' : ' agrees'} with your quiz answers: ${typeName}.`
      : check.confidence === 'medium'
        ? `Mostly consistent with ${typeName}, but not every signal lines up. Use the comparison below to confirm with your own eyes.`
        : check.agreement === 'mixed'
          ? 'Your photos point in different directions, which usually means the light changed the read. Treat this result as a starting point and check it below.'
          : `Your photo leans differently from your quiz answers (${typeName}). Light often causes this. Check it below before you buy anything.`;

  return (
    <div className="mb-6 rounded-2xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-800/50">
      <div className="flex flex-wrap items-center gap-2">
        <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style.cls}`}>{style.label}</span>
        <span className="text-xs text-gray-500">
          {check.photos.length} photo{check.photos.length > 1 ? 's' : ''} checked separately
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-gray-700 dark:text-gray-200">{summary}</p>
      <ul className="mt-3 space-y-1">
        {check.photos.map((p, i) => (
          <li key={i} className="text-xs text-gray-500 dark:text-gray-400">
            Photo {i + 1}: <b className="text-gray-700 dark:text-gray-200">{p.season}, {p.undertone.toLowerCase()}</b>
            {' '}({p.confidence}/100){p.lightingNote ? ` · ${p.lightingNote}` : ''}
          </li>
        ))}
      </ul>
      {check.confidence === 'low' && check.retakeAvailable && (
        <Link
          href={`/upload/${sessionId}?retake=1`}
          className="mt-3 inline-block rounded-xl bg-[#7C3AED] px-4 py-2.5 text-sm font-bold text-white hover:opacity-90"
        >
          Retake in better light (free) →
        </Link>
      )}
    </div>
  );
}

export function CompareSection({ data, sessionId }: { data: ReportData; sessionId: string }) {
  const presets = useMemo(() => buildPresets(data), [data]);
  const [presetId, setPresetId] = useState(presets[0].id);
  const [leftOverride, setLeftOverride] = useState<Swatch | null>(null);
  const [face, setFace] = useState<string | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'none' | 'working'>('loading');

  useEffect(() => {
    let alive = true;
    loadLocalPhoto(sessionId).then(async p => {
      if (!alive) return;
      if (!p) { setState('none'); return; }
      try { const c = await cropFace(p); if (alive) { setFace(c); setState('ready'); } }
      catch { if (alive) setState('none'); }
    });
    return () => { alive = false; };
  }, [sessionId]);

  const onPick = async (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    setState('working');
    try {
      const local = await findFaceLocally(f);
      await saveLocalPhoto(sessionId, local);
      setFace(await cropFace(local));
      setState('ready');
    } catch {
      setState('none');
    }
  };

  const onRemove = async () => {
    await deleteLocalPhoto(sessionId);
    setFace(null);
    setState('none');
  };

  const preset = presets.find(p => p.id === presetId) ?? presets[0];
  const swatches = preset.id === 'mine' && leftOverride ? [leftOverride, preset.swatches[1]] : preset.swatches;
  const best = data.palette?.best ?? [];

  return (
    <section aria-labelledby="compare-title">
      <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">See it yourself</p>
      <h2 id="compare-title" className="mt-1 text-xl font-bold text-gray-900 dark:text-white">Side-by-side color check</h2>
      <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
        Don&apos;t just take our word for it. Look at your <b>skin</b>, not the color: the right color makes skin look even
        and clear; the wrong one makes shadows, redness or dullness stand out. If your eyes disagree with the label, trust your eyes.
      </p>

      <div className="mt-5">
        {data.photoCheck && (
          <PhotoCheckCard check={data.photoCheck} sessionId={sessionId} typeName={data.meta.typeName} />
        )}
      </div>

      {state === 'loading' && <p className="text-sm text-gray-400">Loading…</p>}

      {(state === 'none' || state === 'working') && (
        <div className="rounded-2xl border-2 border-dashed border-gray-200 p-5 text-center dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Your photo is only kept on the device you uploaded it from. Choose a selfie to use here.
            It stays on this device and isn&apos;t uploaded.
          </p>
          <label className="mt-3 inline-block cursor-pointer rounded-xl bg-[#7C3AED] px-4 py-2.5 text-sm font-bold text-white hover:opacity-90">
            <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={onPick} disabled={state === 'working'} />
            {state === 'working' ? 'Preparing…' : 'Choose a selfie'}
          </label>
        </div>
      )}

      {state === 'ready' && face && (
        <>
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
            {presets.map(p => (
              <button
                key={p.id}
                onClick={() => { setPresetId(p.id); setLeftOverride(null); }}
                className={`flex-shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  p.id === preset.id
                    ? 'border-[#7C3AED] bg-[#7C3AED] text-white'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-violet-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300'
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>

          <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">{preset.hint}</p>

          <div className={`mt-3 grid gap-3 ${swatches.length > 2 ? 'grid-cols-2' : 'grid-cols-2'}`}>
            {swatches.map(s => (
              <DrapePanel key={s.label} face={face} swatch={s} small={swatches.length > 2} />
            ))}
          </div>

          {preset.id === 'mine' && best.length > 1 && (
            <div className="mt-4">
              <p className="mb-2 text-xs text-gray-500">Try your other best colors on the left:</p>
              <div className="flex flex-wrap gap-2">
                {best.map(c => (
                  <button
                    key={c.hex + c.name}
                    onClick={() => setLeftOverride({ label: `Best: ${c.name}`, fill: c.hex })}
                    className="h-8 w-8 rounded-full border-2 border-white shadow ring-1 ring-gray-200 hover:scale-110"
                    style={{ backgroundColor: c.hex }}
                    aria-label={c.name}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
          )}

          <p className="mt-4 text-[11px] leading-relaxed text-gray-400">
            Screens show color differently, and your photo&apos;s light affects how this looks. For the truest check, hold real
            fabric or a piece of clothing under your chin in daylight. This photo is stored only on this device.{' '}
            <button onClick={onRemove} className="underline hover:text-gray-600">Remove it from this device</button>
          </p>
        </>
      )}
    </section>
  );
}
