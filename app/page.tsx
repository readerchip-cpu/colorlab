// 2026-12-17 화보 톤 개편(시안 A + B 의 천 견본 사진): 크림 바탕, 세리프 제목, 색은 천·사진에서만.
// 모델은 여러 인종(Grok 생성, 'AI-generated' 표기). 움직임은 DrapeHero 하나.
// 규칙 — 그라데이션·이모지·대문자 라벨·버튼 화살표를 쓰지 않는다. 서울 매장·전문가 대면 진단처럼 읽히는 말은 쓰지 않는다.
import Link from 'next/link';
import { REVIEWS, REVIEW_AVERAGE, REVIEW_COUNT, REVIEW_LABEL } from '@/lib/data/reviews';
import { getPublishedReviews } from '@/lib/data/publishedReviews';
import BusinessInfo from '@/components/BusinessInfo';
import DrapeHero from '@/components/landing/DrapeHero';
import { TYPE_PALETTE, TYPE_EN } from '@/lib/colorData';
import type { PersonalColorType } from '@/types';

const PRICE_USD = process.env.NEXT_PUBLIC_PRICE_USD ?? '6.99';

// 승인된 고객 후기를 반영하려고 한 시간마다 다시 만든다
export const revalidate = 3600;

const STEPS = [
  { title: 'Answer 10 questions', desc: 'About your skin, hair, eyes and the colors people compliment you in. Free, about two minutes.' },
  { title: 'Add a selfie', desc: `If you want the full report ($${PRICE_USD}), take a selfie on the site. Your phone checks the light before anything is sent.` },
  { title: 'Get your season', desc: 'One of 8 Korean seasons, your palette, colors to avoid, and makeup picks you can buy at regular stores.' },
];

const PHOTO_FACTS = [
  { title: 'Light makeup is fine', desc: 'A bold lip or bright eyeshadow can skew the result, so keep it light if you can.' },
  { title: 'Checked on your phone first', desc: 'Your browser looks for your face and for yellow or uneven light, and tells you before you upload.' },
  { title: 'Read by AI, not by people', desc: 'Nobody on our team opens your photo. We never save it.' },
  { title: 'Deleted by our AI provider', desc: 'It goes to Anthropic only for the analysis, which deletes it within 30 days and doesn’t train on it.' },
];

const SEASONS: { type: PersonalColorType; img: string; alt: string; drape: string }[] = [
  { type: '겨울 딥', img: '/demo/season-deep-winter.webp', alt: 'Demo model with deep brown skin in a plum drape', drape: 'Plum' },
  { type: '가을 딥', img: '/demo/season-deep-autumn.webp', alt: 'Demo model with warm medium skin in a terracotta drape', drape: 'Terracotta' },
  { type: '여름 라이트', img: '/demo/season-light-summer.webp', alt: 'Demo model with light neutral skin in a lavender drape', drape: 'Lavender' },
];

const FAQ = [
  {
    q: 'Do I need to remove my makeup?',
    a: 'No. Natural makeup is fine. Strong color makeup (a bright red lip, bold eyeshadow) can skew the result, so keep it light if you can.',
  },
  {
    q: 'What happens to my photo?',
    a: 'It’s used only for your color analysis. ColorLab never saves it and nobody on our team opens it. It’s sent to our AI provider, Anthropic, which deletes it within 30 days (longer only if flagged for misuse or required by law) and doesn’t use it to train models. We don’t use it to identify you.',
  },
  {
    q: 'Do I need a selfie ready in advance?',
    a: 'No. After checkout you can open your camera on the site and take one right then.',
  },
  {
    q: 'What if the light in my room is bad?',
    a: 'Your phone checks each photo for dim, uneven or tinted light before upload. You can add up to 3 photos. Not sure about your result? Run it once more with new photos, free.',
  },
];

const DETAILS = [
  ['What you get', 'A full personal color report, on the web and as a PDF'],
  ['Price', `$${PRICE_USD} USD, one time. No subscription`],
  ['Timing', 'Ready about 1–2 minutes after your selfie. Downloadable for 3 months'],
  ['Email', 'We also email the PDF to the address on your payment'],
  ['Refunds', 'Full refund within 7 days if you haven’t uploaded a photo yet. After your report is created, refunds are for technical errors or duplicate charges'],
] as const;

function PrimaryCta({ label }: { label: string }) {
  return (
    <Link
      href="/test"
      className="inline-flex min-w-[15rem] items-center justify-center rounded-full bg-ink px-8 py-4 text-[17px] font-medium text-cream transition-colors hover:bg-ink/90"
    >
      {label}
    </Link>
  );
}

function SectionTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="text-center">
      <h2 className="font-serif text-[2.1rem] leading-[1.1]">{title}</h2>
      {sub && <p className="mx-auto mt-3 max-w-[22rem] text-[15px] leading-relaxed text-fog">{sub}</p>}
    </div>
  );
}

export default async function LandingPage() {
  const customerReviews = await getPublishedReviews();
  return (
    <main className="min-h-screen bg-cream text-ink">
      <div className="mx-auto max-w-[480px]">
        <header className="border-b border-line px-5 py-4 text-center">
          <span className="font-serif text-[1.6rem] leading-none">ColorLab</span>
        </header>

        {/* 1. 첫 화면 — 말 먼저, 그다음 천만 바뀌는 시연 */}
        <section className="pb-14">
          <div className="px-5 pb-9 pt-10 text-center">
            <h1 className="font-serif text-[2.9rem] leading-[1.02]">
              Find the colors that light up your face
            </h1>
            <p className="mx-auto mt-4 max-w-[23rem] text-[16px] leading-relaxed text-fog">
              Korean-style personal color analysis from a short quiz and one selfie. See which shades even out your
              skin, and which ones make you look tired.
            </p>
            <div className="mt-7">
              <PrimaryCta label="Take the free quiz" />
            </div>
            <p className="mt-3 text-sm text-fog">Free quiz. Full report ${PRICE_USD}.</p>
          </div>
          <DrapeHero />
        </section>

        {/* 2. 시즌 예시 — 피부톤이 다른 세 사람 */}
        <section className="border-t border-line px-5 py-14">
          <SectionTitle
            title="Eight seasons, not four"
            sub="Korean color analysis splits each season by how bright, deep or soft your coloring is. Three of the eight:"
          />
          <div className="mt-9 grid grid-cols-3 gap-2.5">
            {SEASONS.map((s) => (
              <figure key={s.type}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.img} alt={s.alt} width={640} height={800} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                <figcaption className="mt-2.5 text-center">
                  <span className="block font-serif text-[1.05rem] italic leading-tight">{TYPE_EN[s.type]}</span>
                  <span className="mt-2 flex justify-center gap-1" aria-label={`${TYPE_EN[s.type]} palette`}>
                    {TYPE_PALETTE[s.type].map(({ hex, name }) => (
                      <span key={hex} title={name} className="fabric h-3.5 w-3.5 rounded-full ring-1 ring-ink/15" style={{ backgroundColor: hex }} />
                    ))}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-5 text-center text-[13px] text-fog">Demo images of AI-generated models.</p>
        </section>

        {/* 3. 드레이핑 방식 — 천 견본 사진 */}
        <section className="border-t border-line py-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/demo/swatches.webp"
            alt="A fan of fabric color swatches on linen"
            width={1200}
            height={675}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover"
          />
          <div className="px-5 pt-9">
            <SectionTitle title="The Korean draping method, at home" />
            <p className="mt-4 text-[16px] leading-relaxed text-fog">
              Korean color analysts hold fabric swatches under your chin, one at a time, and watch what each one does
              to your skin. ColorLab applies the same idea to your quiz answers and a daylight selfie, then shows the
              colors next to your own face.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-fog">
              It’s an AI estimate, so it can differ from an in-person session.
            </p>
          </div>
        </section>

        {/* 4. 진행 순서 — 실제 순서라 번호를 쓴다 */}
        <section className="border-t border-line px-5 py-14">
          <SectionTitle title="How it works" />
          <ol className="mt-9 space-y-7">
            {STEPS.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-x-3">
                <span className="font-serif text-[2.2rem] leading-none">{i + 1}</span>
                <div>
                  <h3 className="text-[17px] font-semibold">{s.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-fog">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 5. 사진 처리 */}
        <section className="border-t border-line px-5 py-14">
          <SectionTitle title="About your selfie" />
          <dl className="mt-7 divide-y divide-line border-y border-line">
            {PHOTO_FACTS.map((f) => (
              <div key={f.title} className="py-4">
                <dt className="text-[16px] font-semibold">{f.title}</dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-fog">{f.desc}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-center">
            <Link href="/privacy#photos" className="text-[15px] underline underline-offset-4">
              Read the photo policy
            </Link>
          </p>
        </section>

        {/* 6a. 후기 — 영어권 고객(게시 동의 + 운영자 확인된 것만, 없으면 이 섹션 자체가 없다) */}
        {customerReviews.length > 0 && (
          <section className="border-t border-line px-5 py-14">
            <SectionTitle title="From ColorLab customers" sub="Shared with their permission." />
            <div className="mt-9 space-y-9">
              {customerReviews.map((review) => (
                <figure key={review.id}>
                  <blockquote className="font-serif text-[1.15rem] leading-[1.45]">&ldquo;{review.text}&rdquo;</blockquote>
                  <figcaption className="mt-3 text-sm text-fog">
                    {review.name}{review.season ? `, ${review.season}` : ''}, {review.date}
                    {review.incentivized ? ' · Received a free report' : ''}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* 6. 후기 — 한국 당근 후기(출처 표시) */}
        <section className="border-t border-line bg-sand px-5 py-14">
          <SectionTitle
            title="From customers in Korea"
            sub={`${REVIEW_AVERAGE.toFixed(1)} out of 5 from ${REVIEW_COUNT} reviews on Karrot, a Korean marketplace app. ${REVIEW_LABEL.split(' · ')[0]}.`}
          />
          <div className="mt-9 space-y-9">
            {REVIEWS.map((review) => (
              <figure key={review.name + review.date}>
                <blockquote className="font-serif text-[1.15rem] leading-[1.45]">&ldquo;{review.text}&rdquo;</blockquote>
                <figcaption className="mt-3 text-sm text-fog">
                  {review.name}, {review.date}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 7. FAQ — 누르면 열린다 */}
        <section className="border-t border-line px-5 py-14">
          <SectionTitle title="Questions" />
          <div className="mt-7 divide-y divide-line border-y border-line">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-[16px] font-semibold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden className="ml-4 font-serif text-2xl font-normal transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-4 text-[15px] leading-relaxed text-fog">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 8. 하단 행동 유도 */}
        <section className="border-t border-line px-5 py-16 text-center">
          <h2 className="font-serif text-[2.3rem] leading-[1.08]">Start with the free quiz</h2>
          <p className="mt-3 text-[15px] text-fog">You’ll see your likely season first. The full report is optional.</p>
          <div className="mt-7">
            <PrimaryCta label="Take the free quiz" />
          </div>
        </section>

        {/* 9. 상품 정보 */}
        <section className="border-t border-line px-5 py-14">
          <SectionTitle title="The details" />
          <dl className="mt-7 space-y-4">
            {DETAILS.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6rem_1fr] gap-x-3 text-[15px]">
                <dt className="font-semibold">{k}</dt>
                <dd className="leading-relaxed text-fog">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-center">
            <Link href="/refund" className="text-[15px] underline underline-offset-4">
              Read the refund policy
            </Link>
          </p>
        </section>

        <footer className="border-t border-line px-5 py-10 text-center">
          <p className="font-serif text-[1.6rem] leading-none">ColorLab</p>
          <p className="mt-2 text-sm text-fog">Korean-style personal color analysis, generated by AI from your quiz and selfie.</p>
          <nav className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm">
            <a href="mailto:kumokiri@naver.com" className="underline-offset-4 hover:underline">kumokiri@naver.com</a>
            <Link href="/privacy" className="underline-offset-4 hover:underline">Privacy</Link>
            <Link href="/terms" className="underline-offset-4 hover:underline">Terms</Link>
            <Link href="/refund" className="underline-offset-4 hover:underline">Refunds</Link>
          </nav>
          <div className="mt-6 border-t border-line pt-5 text-left">
            <BusinessInfo />
          </div>
          <p className="mt-4 text-[13px] text-fog">© 2026 ColorLab</p>
        </footer>
      </div>
    </main>
  );
}
