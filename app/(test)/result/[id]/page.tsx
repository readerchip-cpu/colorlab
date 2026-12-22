import { cache } from 'react';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getTestSession } from '@/lib/utils/session';
import { getToneFromType } from '@/lib/colorLogic';
import { TYPE_EN, TYPE_DISPLAY, TONE_EN, TYPE_PALETTE, TYPE_DESCRIPTION } from '@/lib/colorData';
import ColorPalette from '@/components/result/ColorPalette';
import ShareModal from '@/components/share/ShareModal';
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
        images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorLab personal color analysis' }],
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
  const tone = getToneFromType(colorType);
  const palette = TYPE_PALETTE[colorType];
  const aiDescription = session.report_content || TYPE_DESCRIPTION[colorType];


  const ctaLabel = `Get the full report for $${PRICE_USD}`;

  return (
    <main className="min-h-screen bg-cream pb-28 text-ink">
      <MetaPixelEvent event="ViewContent" />

      <div className="mx-auto max-w-xl">
        <div className="px-5 py-4">
          <Link href="/" className="font-serif text-[1.6rem] leading-none">ColorLab</Link>
        </div>

        {/* 1. 결과 — 설문 기반 추정이라는 걸 제목에서 밝힌다 */}
        <header className="px-5 pb-6 pt-4">
          <p className="text-[15px] text-fog">From your quiz answers</p>
          <h1 className="mt-1 text-[2.5rem] font-serif font-normal leading-[1.05]">
            You&apos;re likely a {TYPE_EN[colorType]}
          </h1>
          <p className="mt-2 text-[17px] text-fog">
            {TONE_EN[tone]} undertone. Your best colors:
          </p>
        </header>

        {/* 2. 대표 컬러 */}
        <ColorPalette palette={palette} />

        {/* 3. AI 설명 */}
        <section className="px-5 py-10">
          <p className="text-[17px] leading-[1.7]">{aiDescription}</p>
          <p className="mt-3 text-sm text-fog">Written by AI from your quiz answers.</p>
        </section>

        {/* 4. 설문의 한계 */}
        <section className="border-t border-line px-5 py-10">
          <h2 className="text-[1.75rem] font-serif font-normal leading-tight">A quiz can only go so far</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-fog">
            This is an estimate from 10 questions about how you see yourself. A selfie lets the AI read your actual
            skin tone, value and chroma, and check your type against it.
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-x-5 text-[15px]">
            <div>
              <dt className="font-semibold">Quiz only</dt>
              <dd className="mt-2 space-y-1 text-fog">
                <p>Self-reported answers</p>
                <p>Skin tone not measured</p>
                <p>An estimate</p>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">With your selfie</dt>
              <dd className="mt-2 space-y-1">
                <p>Skin tone read from the photo</p>
                <p>Light checked on your phone</p>
                <p>Makeup and hair colors too</p>
              </dd>
            </div>
          </dl>
        </section>

        {/* 5. 전체 리포트 — 아직 사진을 안 올렸으니 남의 얼굴 시연 대신 말로만 안내(2026-12-17 사용자 지적) */}
        <section className="border-t border-line py-10">
          <h2 className="px-5 text-[1.9rem] font-serif font-normal leading-tight">
            See these colors next to your own face
          </h2>
          <p className="mt-2 px-5 text-[15px] leading-relaxed text-fog">
            Add a selfie and the full report puts your photo on your best and worst colors, side by side.
          </p>

          <div className="px-5">
            <h3 className="mt-8 text-[17px] font-semibold">Also in the full report</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line text-[15px]">
              {[
                'Your type re-checked from your photo',
                'Makeup picks: lip, base and eyeshadow, with shop links',
                'Hair colors that work with your skin',
                'Colors to avoid, and why',
                'Outfits in your colors for every season',
                'Celebrities who share your coloring',
                'An answer to your own question',
              ].map((item) => (
                <li key={item} className="py-3">{item}</li>
              ))}
            </ul>
            <p className="mt-6 text-[15px]">
              <span className="font-serif text-[2rem]">${PRICE_USD}</span>
              <span className="ml-2 text-fog">USD, one time</span>
            </p>
            <Link
              href={`/upload/${params.id}`}
              className="mt-4 flex w-full items-center justify-center rounded-full bg-ink py-4 text-[17px] font-semibold text-white transition-colors hover:bg-ink/90"
            >
              {ctaLabel}
            </Link>
          </div>
        </section>

        {/* 6. 공유 */}
        <ShareModal sessionId={params.id} colorType={colorType} />
      </div>

      {/* 하단 고정 버튼 */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-line bg-cream px-5 pb-8 pt-3">
        <Link
          href={`/upload/${params.id}`}
          className="mx-auto flex max-w-xl items-center justify-center rounded-full bg-ink py-4 text-[17px] font-semibold text-white transition-colors hover:bg-ink/90"
        >
          {ctaLabel}
        </Link>
      </div>
    </main>
  );
}
