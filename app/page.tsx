// 2026-12-17 디자인 개편: 흑백 화면 + 색은 천에서만. 움직임은 DrapeHero 하나.
// 규칙 — 그라데이션·이모지·대문자 라벨·버튼 화살표·같은 모양 카드 반복을 쓰지 않는다.
import Link from 'next/link';
import { REVIEWS, REVIEW_AVERAGE, REVIEW_COUNT, REVIEW_LABEL } from '@/lib/data/reviews';
import BusinessInfo from '@/components/BusinessInfo';
import DrapeHero from '@/components/landing/DrapeHero';
import { TYPE_PALETTE, TYPE_EN, TONE_EN } from '@/lib/colorData';
import type { PersonalColorType } from '@/types';

const PRICE_USD = process.env.NEXT_PUBLIC_PRICE_USD ?? '6.99';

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

const SHOWCASE: { type: PersonalColorType; tone: '웜톤' | '쿨톤'; desc: string }[] = [
  { type: '봄 브라이트', tone: '웜톤', desc: 'Warm, clear colors that make the face look awake.' },
  { type: '여름 뮤트', tone: '쿨톤', desc: 'Soft, greyed cool colors for a calm, polished look.' },
  { type: '겨울 딥', tone: '쿨톤', desc: 'Deep, high-contrast colors that hold their own.' },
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
    a: 'Your phone checks each photo for dim, uneven or tinted light before upload. You can add up to 3 photos, and if the result still comes back low confidence, you get one free retake.',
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
      className="flex w-full items-center justify-center rounded-lg bg-black px-6 py-4 text-[17px] font-semibold text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
    >
      {label}
    </Link>
  );
}

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white text-black dark:bg-black dark:text-white">
      <div className="mx-auto max-w-[480px]">
        <header className="px-5 py-4">
          <span className="text-xl font-semibold tracking-tight">ColorLab</span>
        </header>

        {/* 1. 첫 화면 — 천만 바뀌는 시연 */}
        <section>
          <DrapeHero />
          <div className="px-5 pb-14 pt-9">
            <h1 className="text-[2.75rem] font-bold leading-[1.02] tracking-[-0.02em]">
              Same face.
              <br />
              Different colors.
            </h1>
            <p className="mt-4 text-[17px] leading-relaxed text-fog dark:text-neutral-400">
              The right color under your chin evens out your skin. The wrong one makes you look tired. Find out which
              is which, the way Korean color studios do it.
            </p>
            <div className="mt-7">
              <PrimaryCta label="Take the free quiz" />
            </div>
            <p className="mt-3 text-sm text-fog dark:text-neutral-400">Free quiz. Full report ${PRICE_USD}.</p>
          </div>
        </section>

        {/* 2. 진행 순서 — 실제 순서라 번호를 쓴다 */}
        <section className="border-t border-line px-5 py-14 dark:border-neutral-800">
          <h2 className="text-[1.75rem] font-bold leading-tight tracking-[-0.01em]">How it works</h2>
          <ol className="mt-8 space-y-7">
            {STEPS.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.25rem_1fr] gap-x-3">
                <span className="text-[1.75rem] font-bold leading-none tabular-nums">{i + 1}</span>
                <div>
                  <h3 className="text-[17px] font-semibold">{s.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-fog dark:text-neutral-400">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 3. 결과 예시 — 천 띠로 */}
        <section className="border-t border-line py-14 dark:border-neutral-800">
          <div className="px-5">
            <h2 className="text-[1.75rem] font-bold leading-tight tracking-[-0.01em]">Eight seasons, not four</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-fog dark:text-neutral-400">
              Korean studios split each season by how bright, deep or soft your coloring is. Three of the eight:
            </p>
          </div>
          <div className="mt-8 space-y-9">
            {SHOWCASE.map((item) => (
              <div key={item.type}>
                <div className="flex h-24">
                  {TYPE_PALETTE[item.type].map(({ hex, name }) => (
                    <div key={hex} className="fabric flex-1" style={{ backgroundColor: hex }} title={name} />
                  ))}
                </div>
                <div className="mt-3 px-5">
                  <p className="text-[17px] font-semibold">
                    {TYPE_EN[item.type]}
                    <span className="ml-2 font-normal text-fog dark:text-neutral-400">{TONE_EN[item.tone]}</span>
                  </p>
                  <p className="mt-0.5 text-[15px] text-fog dark:text-neutral-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. 사진 처리 */}
        <section className="border-t border-line px-5 py-14 dark:border-neutral-800">
          <h2 className="text-[1.75rem] font-bold leading-tight tracking-[-0.01em]">About your selfie</h2>
          <dl className="mt-6 divide-y divide-line dark:divide-neutral-800">
            {PHOTO_FACTS.map((f) => (
              <div key={f.title} className="py-4">
                <dt className="text-[17px] font-semibold">{f.title}</dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-fog dark:text-neutral-400">{f.desc}</dd>
              </div>
            ))}
          </dl>
          <Link href="/privacy#photos" className="mt-2 inline-block text-[15px] underline underline-offset-4">
            Read the photo policy
          </Link>
        </section>

        {/* 5. 후기 */}
        <section className="border-t border-line px-5 py-14 dark:border-neutral-800">
          <h2 className="text-[1.75rem] font-bold leading-tight tracking-[-0.01em]">From customers in Korea</h2>
          <p className="mt-2 text-[15px] text-fog dark:text-neutral-400">
            {REVIEW_AVERAGE.toFixed(1)} out of 5 from {REVIEW_COUNT} reviews on Karrot, a Korean marketplace app. {REVIEW_LABEL.split(' · ')[0]}.
          </p>
          <div className="mt-8 space-y-8">
            {REVIEWS.map((review) => (
              <figure key={review.name + review.date}>
                <blockquote className="text-[19px] leading-snug">&ldquo;{review.text}&rdquo;</blockquote>
                <figcaption className="mt-3 text-sm text-fog dark:text-neutral-400">
                  {review.name}, {review.date}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 6. FAQ — 누르면 열린다 */}
        <section className="border-t border-line px-5 py-14 dark:border-neutral-800">
          <h2 className="text-[1.75rem] font-bold leading-tight tracking-[-0.01em]">Questions</h2>
          <div className="mt-6 divide-y divide-line border-y border-line dark:divide-neutral-800 dark:border-neutral-800">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden className="ml-4 text-xl font-normal transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-4 text-[15px] leading-relaxed text-fog dark:text-neutral-400">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 7. 하단 행동 유도 */}
        <section className="px-5 py-14">
          <h2 className="text-[1.75rem] font-bold leading-tight tracking-[-0.01em]">Start with the free quiz</h2>
          <p className="mt-2 text-[15px] text-fog dark:text-neutral-400">
            You’ll see your likely season first. The full report is optional.
          </p>
          <div className="mt-6">
            <PrimaryCta label="Take the free quiz" />
          </div>
        </section>

        {/* 8. 상품 정보 */}
        <section className="border-t border-line px-5 py-14 dark:border-neutral-800">
          <h2 className="text-[1.75rem] font-bold leading-tight tracking-[-0.01em]">The details</h2>
          <dl className="mt-6 space-y-4">
            {DETAILS.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6rem_1fr] gap-x-3 text-[15px]">
                <dt className="font-semibold">{k}</dt>
                <dd className="leading-relaxed text-fog dark:text-neutral-400">{v}</dd>
              </div>
            ))}
          </dl>
          <Link href="/refund" className="mt-5 inline-block text-[15px] underline underline-offset-4">
            Read the refund policy
          </Link>
        </section>

        <footer className="border-t border-line px-5 py-10 dark:border-neutral-800">
          <p className="text-lg font-semibold tracking-tight">ColorLab</p>
          <p className="mt-1 text-sm text-fog dark:text-neutral-400">
            Korean-style personal color analysis, generated by AI from your quiz and selfie.
          </p>
          <nav className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <a href="mailto:kumokiri@naver.com" className="underline-offset-4 hover:underline">kumokiri@naver.com</a>
            <Link href="/privacy" className="underline-offset-4 hover:underline">Privacy</Link>
            <Link href="/terms" className="underline-offset-4 hover:underline">Terms</Link>
            <Link href="/refund" className="underline-offset-4 hover:underline">Refunds</Link>
          </nav>
          <div className="mt-5 border-t border-line pt-4 dark:border-neutral-800">
            <BusinessInfo />
          </div>
          <p className="mt-4 text-xs text-fog dark:text-neutral-500">© 2026 ColorLab</p>
        </footer>
      </div>
    </main>
  );
}
