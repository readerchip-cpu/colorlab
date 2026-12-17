import Link from 'next/link';
import { Camera, Palette, BookOpen, Star } from 'lucide-react';
import { REVIEWS, REVIEW_AVERAGE, REVIEW_COUNT, REVIEW_LABEL } from '@/lib/data/reviews';
import BusinessInfo from '@/components/BusinessInfo';
import { TYPE_PALETTE, TYPE_EN, TONE_EN } from '@/lib/colorData';

const PRICE_USD = process.env.NEXT_PUBLIC_PRICE_USD ?? '6.99';
import type { PersonalColorType } from '@/types';

// ────────────────────────────────────────────────────────────
// 정적 데이터
// ────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: Camera,
    title: 'Selfie analysis',
    desc: 'Upload a selfie and our AI reads your skin tone, value and chroma from the photo itself.',
    chip: 'bg-violet-100 text-violet-600',
  },
  {
    icon: Palette,
    title: 'The Korean 8-season method',
    desc: 'Beyond spring, summer, autumn and winter: 8 detailed types, the way Korean color studios do it.',
    chip: 'bg-pink-100 text-pink-600',
  },
  {
    icon: BookOpen,
    title: 'Your personal color guide',
    desc: 'Makeup, hair and clothing: how to use your colors every day, with K-beauty product picks.',
    chip: 'bg-amber-100 text-amber-600',
  },
];

interface ShowcaseItem {
  type: PersonalColorType;
  tone: '웜톤' | '쿨톤';
  gradient: string;
  keywords: string[];
  desc: string;
}

const SHOWCASE: ShowcaseItem[] = [
  {
    type: '봄 브라이트',
    tone: '웜톤',
    gradient: 'from-rose-50 to-amber-50',
    keywords: ['Radiant', 'Lively', 'Fresh'],
    desc: 'Warm, bright colors make your face light up.',
  },
  {
    type: '여름 뮤트',
    tone: '쿨톤',
    gradient: 'from-sky-50 to-violet-50',
    keywords: ['Calm', 'Refined', 'Soft'],
    desc: 'Soft, muted cool colors give you a polished, elegant look.',
  },
  {
    type: '겨울 딥',
    tone: '쿨톤',
    gradient: 'from-indigo-50 to-slate-100',
    keywords: ['Striking', 'Chic', 'Bold'],
    desc: 'Deep, clear colors bring out your strongest look.',
  },
];


// ────────────────────────────────────────────────────────────
// 서브 컴포넌트
// ────────────────────────────────────────────────────────────

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  );
}

function ResultCardPreview() {
  const colors = TYPE_PALETTE['여름 뮤트'];
  return (
    <div className="mx-auto mt-12 max-w-xs">
      <div className="relative">
        <div className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-3xl bg-violet-300/40 blur-sm" />
        <div className="relative overflow-hidden rounded-3xl bg-white shadow-2xl shadow-violet-200/60 dark:bg-gray-800">
          {/* 카드 헤더 */}
          <div className="bg-gradient-to-r from-sky-50 to-violet-50 px-5 pt-5 pb-4 dark:bg-gray-900 dark:from-gray-900 dark:to-gray-900">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
              Personal color result
            </p>
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black tracking-tight text-gray-900 dark:text-gray-100">{TYPE_EN['여름 뮤트']}</h3>
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">
                Cool
              </span>
            </div>
          </div>

          {/* 팔레트 */}
          <div className="flex items-center gap-3 px-5 py-4">
            {colors.map(({ hex, name }) => (
              <div key={hex} className="flex flex-col items-center gap-1.5">
                <div
                  className="h-11 w-11 rounded-full shadow ring-2 ring-white"
                  style={{ backgroundColor: hex }}
                />
                <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400">{name}</span>
              </div>
            ))}
          </div>

          {/* AI 요약 */}
          <div className="border-t border-gray-50 px-5 py-4 dark:border-gray-700">
            <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-400">
              Calm, refined cool colors suit you best. Lavender, rose and steel blue bring out your best features.
            </p>
          </div>

          {/* 잠긴 섹션 힌트 */}
          <div className="flex items-center gap-2 border-t border-gray-50 bg-gray-50/80 px-5 py-3 dark:border-gray-700 dark:bg-gray-700/50">
            <span className="text-xs text-gray-400">🔒</span>
            <span className="text-xs text-gray-400 dark:text-gray-500">Includes makeup picks, hair guide and styling tips</span>
          </div>
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-gray-400 dark:text-gray-500">
        ↑ Sample result card
      </p>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// 메인 페이지
// ────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white dark:bg-gray-900">

      {/* ── 1. 히어로 섹션 ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-violet-50 via-violet-50/30 to-white px-5 pb-20 pt-14 text-center dark:bg-gray-900 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900">
        {/* 장식 blob */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 bottom-10 h-56 w-56 rounded-full bg-pink-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-lg">
          <span className="mb-5 inline-block rounded-full border border-violet-200 bg-white/80 px-4 py-1.5 text-xs font-semibold text-violet-600 shadow-sm backdrop-blur-sm dark:border-violet-700 dark:bg-gray-800/80 dark:text-purple-400">
            ✨ Korean-style personal color analysis
          </span>

          <h1 className="mb-4 text-[2.6rem] font-black leading-[1.15] tracking-tight text-gray-900 dark:text-gray-100">
            Find the colors that
            <br />
            <span className="text-[#7C3AED]">actually suit you</span>
          </h1>

          <p className="mb-8 text-base leading-relaxed text-gray-500 dark:text-gray-400">
            Start with a free 10-question quiz
            <br />
            then one selfie for your full report
          </p>

          <Link
            href="/test"
            className="inline-block rounded-2xl bg-[#7C3AED] px-10 py-5 md:py-4 text-lg md:text-base font-bold text-white shadow-xl shadow-violet-300 transition-all hover:-translate-y-0.5 hover:shadow-violet-400 active:translate-y-0"
          >
            Take the free quiz →
          </Link>

          <div className="grid grid-cols-2 gap-2 mt-4 px-4 max-w-xs mx-auto">
            <span className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 text-xs font-medium rounded-full border border-purple-200 dark:border-purple-800">
              💄 Light makeup OK
            </span>
            <span className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 text-xs font-medium rounded-full border border-purple-200 dark:border-purple-800">
              📸 One selfie
            </span>
            <span className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 text-xs font-medium rounded-full border border-purple-200 dark:border-purple-800">
              🔒 Analyzed by AI
            </span>
            <span className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 text-xs font-medium rounded-full border border-purple-200 dark:border-purple-800">
              ⚡ We don&apos;t save your photo
            </span>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-2">Free quiz · full report ${PRICE_USD}</p>

          {/* 결과 카드 미리보기 */}
          <ResultCardPreview />
        </div>
      </section>

      {/* ── 2. 서비스 특징 ── */}
      <section className="bg-gray-50 px-5 py-16 dark:bg-gray-800/50">
        <div className="mx-auto max-w-lg">
          <p className="mb-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-violet-400 dark:text-purple-400">
            Features
          </p>
          <h2 className="mb-10 text-center text-2xl font-black text-gray-900 dark:text-gray-100">
            Why ColorLab?
          </h2>

          <div className="space-y-4">
            {FEATURES.map(({ icon: Icon, title, desc, chip }) => (
              <div key={title} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm dark:bg-gray-800">
                <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl ${chip}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="mb-1 font-bold text-gray-900 dark:text-gray-100">{title}</h3>
                  <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2.5. AI 보정 분석 섹션 ── */}
      <section className="py-16 px-6 bg-gradient-to-b from-purple-50 to-white dark:from-purple-950/20 dark:to-gray-900">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 text-xs font-bold rounded-full mb-3">
              💡 Unsure about uploading a photo?
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold dark:text-white leading-tight">
              Here&apos;s exactly what<br />
              happens to your photo
            </h2>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg dark:shadow-sm dark:shadow-purple-900/10 space-y-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">💄</span>
              <div className="flex-1">
                <p className="text-sm font-bold text-gray-900 dark:text-white mb-1">No need to remove your makeup</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  Natural makeup is fine. Bold lip, blush or eyeshadow colors can skew the result, so keep them light if you can.
                </p>
              </div>
            </div>

            <div className="border-t border-gray-100 dark:border-gray-700"></div>

            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">🔒</span>
              <div className="flex-1">
                <p className="text-sm font-bold text-gray-900 dark:text-white mb-1">Analyzed by AI, not viewed by people</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  Your photo is analyzed automatically by AI. Nobody on our team opens it.
                </p>
              </div>
            </div>

            <div className="border-t border-gray-100 dark:border-gray-700"></div>

            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">⚡</span>
              <div className="flex-1">
                <p className="text-sm font-bold text-gray-900 dark:text-white mb-1">We don&apos;t save your photo</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  ColorLab never saves your photo. It&apos;s sent to our AI provider (Anthropic) only for the analysis, which deletes it within 30 days and doesn&apos;t train on it.
                </p>
              </div>
            </div>

            <div className="border-t border-gray-100 dark:border-gray-700"></div>

            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">📸</span>
              <div className="flex-1">
                <p className="text-sm font-bold text-gray-900 dark:text-white mb-1">One selfie, taken right then</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  No need to prepare a photo. After checkout, take a selfie on the site and your report is ready in about 1–2 minutes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. 결과 예시 ── */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-lg">
          <p className="mb-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-violet-400 dark:text-purple-400">
            Result Preview
          </p>
          <h2 className="mb-2 text-center text-2xl font-black text-gray-900 dark:text-gray-100">
            What will my result look like?
          </h2>
          <p className="mb-10 text-center text-sm text-gray-400 dark:text-gray-500">
            You&apos;ll get one of 8 types. Here are three of them.
          </p>

          <div className="space-y-4">
            {SHOWCASE.map((item) => {
              const palette = TYPE_PALETTE[item.type];
              return (
                <div
                  key={item.type}
                  className={`overflow-hidden rounded-3xl bg-gradient-to-br ${item.gradient} dark:bg-gray-800 dark:from-gray-800 dark:to-gray-800 p-5`}
                >
                  <div className="mb-3 flex items-center gap-2.5">
                    <h3 className="text-xl font-black text-gray-900 dark:text-gray-100">{TYPE_EN[item.type]}</h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        item.tone === '웜톤'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-indigo-100 text-indigo-700'
                      }`}
                    >
                      {TONE_EN[item.tone]}
                    </span>
                  </div>

                  <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">{item.desc}</p>

                  <div className="mb-4 flex items-center gap-3">
                    {palette.map(({ hex, name }) => (
                      <div key={hex} className="flex flex-col items-center gap-1.5">
                        <div
                          className="h-10 w-10 rounded-full shadow-md ring-2 ring-white"
                          style={{ backgroundColor: hex }}
                        />
                        <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400">{name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {item.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="rounded-full bg-white/70 px-2.5 py-0.5 text-xs font-medium text-gray-700 backdrop-blur-sm"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. 사용자 후기 ── */}
      <section className="bg-gray-50 px-5 py-16 dark:bg-gray-800/50">
        <div className="mx-auto max-w-lg">
          <p className="mb-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-violet-400 dark:text-purple-400">
            Reviews
          </p>
          <h2 className="mb-10 text-center text-2xl font-black text-gray-900 dark:text-gray-100">
            Reviews from our Korean customers
          </h2>

          <div className="space-y-3">
            {REVIEWS.map((review) => (
              <div
                key={review.name + review.date}
                className="rounded-2xl bg-white p-5 shadow-sm dark:bg-gray-800"
              >
                <StarRow count={review.rating} />
                <p className="my-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">{review.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-gray-400 dark:text-gray-500">
                      {REVIEW_LABEL} · {review.date}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-center gap-3">
            <StarRow count={5} />
            <span className="text-sm font-bold text-gray-800 dark:text-gray-200">{REVIEW_AVERAGE.toFixed(1)} / 5.0</span>
            <span className="text-sm text-gray-400 dark:text-gray-500">· {REVIEW_COUNT} Karrot reviews (Korea)</span>
          </div>
        </div>
      </section>

      {/* ── 4.5. FAQ ── */}
      <section className="px-5 py-16 dark:bg-gray-900">
        <div className="mx-auto max-w-lg">
          <p className="mb-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-violet-400 dark:text-purple-400">
            FAQ
          </p>
          <h2 className="mb-10 text-center text-2xl font-black text-gray-900 dark:text-gray-100">
            FAQ
          </h2>

          <div className="space-y-4">
            {[
              {
                q: 'Do I need to remove my makeup?',
                a: 'No. Natural makeup is fine. Strong color makeup (a bright red lip, bold eyeshadow) can skew the result, so keep it light if you can.',
              },
              {
                q: 'What happens to my photo?',
                a: 'It\'s used only for your color analysis. ColorLab never saves it and nobody on our team opens it. It\'s sent to our AI provider, Anthropic, which deletes it within 30 days (longer only if flagged for misuse or required by law) and doesn\'t use it to train models. We don\'t use it to identify you.',
              },
              {
                q: 'Do I need a selfie ready in advance?',
                a: 'No. After checkout you can open your camera on the site and take one right then.',
              },
            ].map(({ q, a }) => (
              <div key={q} className="rounded-2xl bg-white p-5 shadow-sm dark:bg-gray-800">
                <p className="mb-2 font-bold text-gray-900 dark:text-gray-100">Q. {q}</p>
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">A. {a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. 하단 CTA ── */}
      <section className="px-5 py-16 text-center">
        <div className="mx-auto max-w-lg">
          <Link
            href="/test"
            className="inline-block rounded-2xl bg-[#7C3AED] px-10 py-5 md:py-4 text-lg md:text-base font-bold text-white shadow-xl shadow-violet-200 transition-all hover:-translate-y-0.5 hover:opacity-95"
          >
            Take the free quiz now →
          </Link>

          <p className="mt-6 text-sm leading-relaxed text-gray-400 dark:text-gray-500">
            The quiz is free.
            <br />
            After you see your result, you can choose to get the full report.
          </p>
        </div>
      </section>

      {/* ── 6. 서비스 안내 ── */}
      <section className="bg-gray-50 px-5 py-16 dark:bg-gray-900">
        <div className="mx-auto max-w-lg">
          <p className="mb-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-violet-400 dark:text-purple-400">
            Service Information
          </p>
          <h2 className="mb-10 text-center text-2xl font-black text-gray-900 dark:text-gray-100">
            What you get
          </h2>

          <div className="space-y-5">
            {[
              { emoji: '📋', title: 'Product', desc: 'ColorLab full personal color report (digital PDF + web version)' },
              { emoji: '💰', title: 'Price', desc: `$${PRICE_USD} USD, one-time` },
              { emoji: '⏱️', title: 'Delivery', desc: 'Available right after payment (downloadable for 3 months from the payment date)' },
              { emoji: '📦', title: 'How it works', desc: 'After payment, upload a selfie → AI analysis (about 1–2 minutes) → view your web report and download the PDF' },
              { emoji: '💌', title: 'Email copy', desc: 'Your PDF report is also sent to the email you enter' },
            ].map(({ emoji, title, desc }) => (
              <div key={title} className="border-l-4 border-violet-600 pl-4">
                <p className="mb-1 text-sm font-bold text-gray-900 dark:text-white">{emoji} {title}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{desc}</p>
              </div>
            ))}
            <div className="border-l-4 border-violet-600 pl-4">
              <p className="mb-1 text-sm font-bold text-gray-900 dark:text-white">🔄 Refund policy</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Full refund within 7 days if you haven&apos;t uploaded a photo yet. Once your report is created, it can&apos;t be refunded unless a technical error stops it from being delivered or you were charged twice.
              </p>
              <Link href="/refund" className="mt-1 inline-block text-sm text-violet-600 underline dark:text-violet-400">
                Read the full refund policy →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. 푸터 ── */}
      <footer className="border-t border-gray-100 bg-gray-50 px-5 py-10 dark:border-gray-700 dark:bg-gray-800/50">
        <div className="mx-auto max-w-lg">
          <div className="mb-4 flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-[#7C3AED]" />
            <span className="text-lg font-black tracking-tight text-gray-800 dark:text-gray-200">ColorLab</span>
          </div>

          <p className="mb-5 text-xs leading-relaxed text-gray-400 dark:text-gray-500">
            Korean-style personal color analysis, generated by AI from your quiz and selfie.
          </p>

          <div className="mb-5 flex flex-wrap gap-x-5 gap-y-2 text-xs">
            <a
              href="mailto:kumokiri@naver.com"
              className="text-gray-500 transition-colors hover:text-violet-600 dark:text-gray-400 dark:hover:text-purple-400"
            >
              Contact: kumokiri@naver.com
            </a>
            <Link href="/privacy" className="text-gray-500 transition-colors hover:text-violet-600 dark:text-gray-400 dark:hover:text-purple-400">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-500 transition-colors hover:text-violet-600 dark:text-gray-400 dark:hover:text-purple-400">
              Terms of Service
            </Link>
            <Link href="/refund" className="text-gray-500 transition-colors hover:text-violet-600 dark:text-gray-400 dark:hover:text-purple-400">
              Refund Policy
            </Link>
            <Link href="/payment-complete" className="text-gray-500 transition-colors hover:text-violet-600 dark:text-gray-400 dark:hover:text-purple-400">
              Payment help
            </Link>
          </div>

          <div className="mb-4 border-t border-gray-100 pt-4 dark:border-gray-700">
            <BusinessInfo />
          </div>

          <p className="text-[11px] text-gray-400 dark:text-gray-500">
            © 2026 ColorLab. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
