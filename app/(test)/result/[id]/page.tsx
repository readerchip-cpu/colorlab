import { cache } from 'react';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getTestSession } from '@/lib/utils/session';
import { getSeasonFromType, getToneFromType } from '@/lib/colorLogic';
import { TYPE_EN, TYPE_DISPLAY, TONE_EN, SEASON_GRADIENT, TYPE_PALETTE, TYPE_DESCRIPTION } from '@/lib/colorData';
import ColorPalette from '@/components/result/ColorPalette';
import ShareModal from '@/components/share/ShareModal';
import KarrotPixelEvent from '@/components/KarrotPixelEvent';
import MetaPixelEvent from '@/components/MetaPixelEvent';
import type { PersonalColorType } from '@/types';

interface Props {
  params: { id: string };
}

const PRICE_USD = process.env.PAYPAL_PRICE_USD ?? '6.99';

const fetchSession = cache(async (id: string) => {
  return getTestSession(id);
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const session = await fetchSession(params.id);
    if (!session.result_type) return { title: 'ColorLab' };
    const type = session.result_type as PersonalColorType;
    const display = TYPE_DISPLAY[type];
    return {
      title: `My personal color: ${TYPE_EN[type]} | ColorLab`,
      description: `${display}. See my personal color result from ColorLab.`,
      openGraph: {
        title: `My personal color is ${TYPE_EN[type]}!`,
        description: `Personal color result: ${display}`,
        url: `${process.env.NEXT_PUBLIC_BASE_URL}/result/${params.id}`,
      },
    };
  } catch {
    return { title: 'ColorLab' };
  }
}

export default async function ResultPage({ params }: Props) {
  let session;
  try {
    session = await fetchSession(params.id);
  } catch {
    notFound();
  }

  if (!session.result_type) notFound();

  if (session.is_paid) {
    redirect(`/report/${params.id}`);
  }

  const colorType = session.result_type as PersonalColorType;
  const season = getSeasonFromType(colorType);
  const tone = getToneFromType(colorType);
  const displayName = TYPE_DISPLAY[colorType];
  const palette = TYPE_PALETTE[colorType];
  const gradient = SEASON_GRADIENT[season];
  const aiDescription = session.report_content || TYPE_DESCRIPTION[colorType];

  return (
    <main className="min-h-screen bg-white pb-28 dark:bg-gray-900">
      <KarrotPixelEvent event="ViewContent" />
      <MetaPixelEvent event="ViewContent" />

      {/* ── 1. 헤더 ── */}
      <header
        className={`bg-gradient-to-b ${gradient} to-white px-5 pb-12 pt-14 text-center dark:bg-gray-900 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900`}
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500">
          Your personal color
        </p>
        <h1 className="mb-3 text-5xl font-black tracking-tight text-gray-900 dark:text-gray-100">
          {TYPE_EN[colorType]}
        </h1>
        <p className="mb-5 text-sm font-medium text-gray-500 dark:text-gray-400">{displayName}</p>
        <span
          className={`inline-block rounded-full px-5 py-1.5 text-sm font-bold ${
            tone === '웜톤'
              ? 'bg-amber-100 text-amber-700'
              : 'bg-indigo-100 text-indigo-700'
          }`}
        >
          {TONE_EN[tone]}
        </span>
      </header>

      {/* ── 2. 대표 컬러 팔레트 ── */}
      <ColorPalette palette={palette} />

      {/* ── 3. AI 서사형 설명 ── */}
      <section className="mx-auto max-w-xl px-5 py-10">
        <div className="mb-10 border-t border-gray-100 dark:border-gray-700" />
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500">
          Your result (AI-written from your quiz answers)
        </p>
        <p className="font-serif text-[17px] leading-[2] tracking-wide text-gray-700 dark:text-gray-300">
          {aiDescription}
        </p>
      </section>

      {/* ── 4. 전환 포인트 섹션 ── */}
      <section className="mx-auto max-w-xl px-5 pb-4 pt-0">
        <div
          style={{
            background: '#F5F0FF',
            border: '1px solid #7C3AED',
            borderRadius: '12px',
            padding: '20px',
          }}
        >
          <p style={{ fontSize: '16px', fontWeight: 600, color: '#7C3AED', marginBottom: '12px' }}>
            ⚠️ A quiz can only go so far
          </p>
          <p style={{ fontSize: '14px', color: '#555', lineHeight: 1.7, marginBottom: '16px' }}>
            This result is an estimate based on 10 questions.
            <br />
            When your selfie is analyzed for skin tone, value and chroma,
            <br />
            you get a more precise type and colors picked for you.
          </p>
          <div style={{ borderTop: '1px solid #DDD4FF', margin: '16px 0' }} />
          <div className="flex flex-wrap gap-3">
            <div className="min-w-[120px] flex-1">
              <p style={{ fontSize: '13px', color: '#999', fontWeight: 600, marginBottom: '8px' }}>
                Quiz only
              </p>
              <ul className="space-y-1.5">
                {['Skin tone not measured', 'Based on self-reported answers', 'An estimate'].map(
                  (item) => (
                    <li
                      key={item}
                      style={{ fontSize: '13px', color: '#999', display: 'flex', gap: '6px', alignItems: 'flex-start' }}
                    >
                      <span>✗</span>
                      <span>{item}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
            <div className="min-w-[120px] flex-1">
              <p style={{ fontSize: '13px', color: '#7C3AED', fontWeight: 600, marginBottom: '8px' }}>
                Selfie analysis (AI)
              </p>
              <ul className="space-y-1.5">
                {['Reads your skin tone from a photo', 'Just one selfie', 'Makeup and hair colors too'].map(
                  (item) => (
                    <li
                      key={item}
                      style={{ fontSize: '13px', color: '#7C3AED', display: 'flex', gap: '6px', alignItems: 'flex-start' }}
                    >
                      <span>✓</span>
                      <span>{item}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. 정밀 분석 리포트 blur 미리보기 ── */}
      <section className="mx-auto max-w-xl px-5 py-4">
        <div className="rounded-3xl bg-gradient-to-br from-violet-600 to-purple-800 p-6 shadow-xl">
          <p className="mb-4 text-center text-xs font-bold uppercase tracking-widest text-white/80">
            ✨ Inside your full report
          </p>
          <div className="space-y-3">
            {[
              {
                title: 'Celebrities who share your coloring',
                preview: 'Stars with the same season as you, what makes their colors work, and the makeup and outfits you can borrow from them.',
              },
              {
                title: 'Colors to avoid',
                preview: 'The shades that wash you out or make your skin look dull, and why, so you can skip them when you shop.',
              },
              {
                title: 'Looks for every season',
                preview: 'Outfit ideas in your colors for spring, summer, fall and winter, ready to use the next time you pick out clothes.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm"
              >
                <div className="select-none px-4 py-4">
                  <p className="mb-1.5 text-xs font-bold text-white">{item.title}</p>
                  <p
                    className="text-xs leading-relaxed text-white/90"
                    style={{ filter: 'blur(5px)', userSelect: 'none' }}
                  >
                    {item.preview}
                  </p>
                </div>
                <div className="absolute inset-0 flex items-center justify-end bg-gradient-to-r from-transparent via-transparent to-purple-800/60 px-4">
                  <span className="text-sm">🔒</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. 인페이지 CTA 버튼 ── */}
      <section className="mx-auto max-w-xl px-5 py-4">
        <Link
          href={`/upload/${params.id}`}
          className="block w-full rounded-2xl bg-[#7C3AED] py-4 text-center text-base font-bold text-white shadow-lg shadow-violet-200 transition-opacity hover:opacity-90"
        >
          Get my full analysis · ${PRICE_USD} →
        </Link>
      </section>

      {/* ── 7. 가격 카드 ── */}
      <section className="mx-auto max-w-xl px-5 py-2 pb-6">
        <div className="overflow-hidden rounded-3xl border border-violet-100 bg-gradient-to-b from-violet-50 to-white dark:border-violet-800 dark:bg-gray-800 dark:from-gray-800 dark:to-gray-800">
          <div className="p-7">
            <p className="mb-4 text-center text-xs font-bold uppercase tracking-widest text-violet-400">
              What's in the full analysis
            </p>
            <ul className="mb-6 space-y-2">
              {[
                'Photo-based re-check of your type',
                'Makeup color picks (lip, foundation, eyeshadow)',
                'Hair color guide',
                'Clothing color palette',
                'Styling for every season',
                'Personal advice for your question',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-gray-700 dark:text-gray-300">
                  <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-violet-100 text-[11px] font-bold text-violet-600">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex items-baseline justify-center gap-3">
              <span className="text-3xl font-black text-violet-700">${PRICE_USD}</span>
              <span className="text-sm text-gray-400">USD · one-time</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. SNS 공유 ── */}
      <ShareModal sessionId={params.id} colorType={colorType} />

      {/* ── 하단 고정 CTA 버튼 ── */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-gray-100 bg-white/95 px-5 pb-8 pt-3 backdrop-blur-sm dark:border-gray-700 dark:bg-gray-900/95">
        <Link
          href={`/upload/${params.id}`}
          className="mx-auto block max-w-xl rounded-2xl bg-[#7C3AED] py-4 text-center text-lg md:text-base font-bold text-white shadow-lg shadow-violet-200 transition-opacity hover:opacity-90"
        >
          Get my full analysis · ${PRICE_USD} →
        </Link>
      </div>
    </main>
  );
}
