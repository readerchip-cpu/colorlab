'use client';

// 랜딩 첫 화면(2026-12-17 화보 톤): 같은 얼굴 아래 천만 바뀐다. 모델은 Grok 생성(미국 한국관심층 최대 집단에 맞춰 백인 여성). 사진은 tools/drape_recolor.py 가 만든 것(얼굴 픽셀은 전부 같다).
// 움직임은 이것 하나 — 자동 전환은 사용자가 색을 누르거나 '움직임 줄이기'면 멈춘다.
import { useEffect, useState } from 'react';

const DRAPES = [
  { file: 'rose', name: 'Cool rose', hex: '#C8507A', season: 'Summer' },
  { file: 'mustard', name: 'Mustard', hex: '#D9A441', season: 'Autumn' },
  { file: 'sky', name: 'Sky blue', hex: '#7FA7D9', season: 'Summer' },
  { file: 'coral', name: 'Coral', hex: '#EE7A5E', season: 'Spring' },
  { file: 'forest', name: 'Forest', hex: '#2F5D46', season: 'Autumn' },
  { file: 'plum', name: 'Plum', hex: '#6B2D5C', season: 'Winter' },
] as const;

const INTERVAL_MS = 2600;

export default function DrapeHero() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setAuto(false);
  }, []);

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => {
      setActive((a) => {
        setPrev(a);
        return (a + 1) % DRAPES.length;
      });
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [auto]);

  function pick(i: number) {
    setAuto(false);
    if (i === active) return;
    setPrev(active);
    setActive(i);
  }

  const d = DRAPES[active];

  return (
    <div>
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#8a8079]">
        {/* 모든 사진을 미리 받아 두고, 직전 사진 위에 새 사진을 아래에서 위로 펼친다 */}
        {DRAPES.map((x, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i === active ? `${x.file}-${active}-on` : x.file}
            src={`/demo/drape-${x.file}.webp`}
            alt={i === active ? `Demo model wearing a ${x.name.toLowerCase()} drape` : ''}
            aria-hidden={i !== active}
            width={1008}
            height={1792}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : 'auto'}
            className={`absolute inset-0 h-full w-full object-cover object-[50%_30%] ${
              i === active ? 'z-20 motion-safe:animate-drape' : i === prev ? 'z-10' : 'z-0 opacity-0'
            }`}
          />
        ))}
        <p className="absolute bottom-3 left-3 z-30 rounded-sm bg-black/50 px-1.5 py-0.5 text-white text-[13px]">Demo image, AI-generated model</p>
      </div>

      <div className="mt-4 flex items-baseline justify-between px-5">
        <p className="text-sm text-ink" aria-live="polite">
          <span className="font-serif text-lg italic">{d.name}</span>
          <span className="text-fog">, a {d.season} color</span>
        </p>
        {auto && (
          <button
            type="button"
            onClick={() => setAuto(false)}
            className="icon-btn text-[13px] text-fog underline underline-offset-4"
          >
            Pause
          </button>
        )}
      </div>

      <div className="mt-3 flex justify-between px-5" role="radiogroup" aria-label="Try a drape color">
        {DRAPES.map((x, i) => (
          <button
            key={x.file}
            type="button"
            role="radio"
            aria-checked={i === active}
            aria-label={x.name}
            onClick={() => pick(i)}
            className={`fabric h-11 w-11 rounded-full transition-transform duration-200 ${
              i === active ? 'scale-110 ring-1 ring-ink ring-offset-[3px] ring-offset-cream' : ''
            }`}
            style={{ backgroundColor: x.hex }}
          />
        ))}
      </div>
    </div>
  );
}
