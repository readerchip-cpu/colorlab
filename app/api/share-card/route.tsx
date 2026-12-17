import { ImageResponse } from 'next/og';
import { getTestSession } from '@/lib/utils/session';
import { TYPE_EN, TONE_EN, TYPE_PALETTE } from '@/lib/colorData';
import { getToneFromType } from '@/lib/colorLogic';
import type { PersonalColorType } from '@/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// 2026-12-17 화보 톤: 크림 바탕, 세리프 타입명, 오른쪽은 팔레트 천 띠. 그라데이션·보라·대문자 라벨 없음.
// satori 는 woff2 를 못 읽으므로 Google Fonts 에서 TTF 를 받는다(User-Agent 없이 요청하면 TTF URL 이 온다).
const fontCache = new Map<string, ArrayBuffer | null>();

async function loadTtf(family: string): Promise<ArrayBuffer | null> {
  if (fontCache.has(family)) return fontCache.get(family) ?? null;
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=${family}`).then((r) => r.text());
    const match = css.match(/url\(([^)]+\.ttf)\)/);
    const data = match ? await fetch(match[1]).then((r) => r.arrayBuffer()) : null;
    fontCache.set(family, data);
    return data;
  } catch {
    return null;
  }
}

const INK = '#2A1F1A';
const FOG = '#6A5D55';
const CREAM = '#F5EFE7';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get('session_id');

  if (!sessionId) {
    return new Response('Missing session_id', { status: 400 });
  }

  let session;
  try {
    session = await getTestSession(sessionId);
  } catch {
    return new Response('Session not found', { status: 404 });
  }

  if (!session.result_type) {
    return new Response('No result type', { status: 400 });
  }

  const colorType = session.result_type as PersonalColorType;
  const typeEn = TYPE_EN[colorType];
  const palette = TYPE_PALETTE[colorType];
  const tone = getToneFromType(colorType);

  const [serif, sans] = await Promise.all([loadTtf('Instrument+Serif'), loadTtf('Instrument+Sans:wght@500')]);
  const fonts = [
    ...(serif ? [{ name: 'Instrument Serif', data: serif, weight: 400 as const }] : []),
    ...(sans ? [{ name: 'Instrument Sans', data: sans, weight: 500 as const }] : []),
  ];
  const serifFamily = serif ? '"Instrument Serif"' : 'Georgia, serif';
  const sansFamily = sans ? '"Instrument Sans"' : 'system-ui, sans-serif';

  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: 'flex', background: CREAM, color: INK, fontFamily: sansFamily }}>
        {/* 왼쪽: 글 */}
        <div style={{ width: 720, display: 'flex', flexDirection: 'column', padding: '60px 64px' }}>
          <span style={{ fontFamily: serifFamily, fontSize: 40, lineHeight: 1 }}>ColorLab</span>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ fontFamily: serifFamily, fontSize: 34, color: FOG, fontStyle: 'italic' }}>My colors are</span>
            <span style={{ fontFamily: serifFamily, fontSize: 112, lineHeight: 1, marginTop: 10, letterSpacing: '-1px' }}>
              {typeEn}
            </span>
            <span style={{ fontSize: 24, color: FOG, marginTop: 22 }}>
              {TONE_EN[tone]} undertone · {palette.map((p) => p.name).join(', ')}
            </span>
          </div>

          <span style={{ fontSize: 20, color: FOG }}>Korean-style personal color analysis · colorlab.ai.kr</span>
        </div>

        {/* 오른쪽: 팔레트 천 띠 */}
        <div style={{ flex: 1, display: 'flex' }}>
          {palette.map(({ hex }) => (
            <div key={hex} style={{ flex: 1, background: hex }} />
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts },
  );
}
