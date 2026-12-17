import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getTestSession } from '@/lib/utils/session';
import { TYPE_DISPLAY } from '@/lib/colorData';
import PaymentWidget from '@/components/payment/PaymentWidget';
import PaypalButton from '@/components/pay/PaypalButton';
import MetaPixelEvent from '@/components/MetaPixelEvent';
import type { PersonalColorType } from '@/types';
import { adminClient } from '@/lib/supabase/admin';

interface Props {
  params: { id: string };
  searchParams: { error?: string; message?: string };
}

// 영어판: PayPal(USD) 단일 결제. 실제 청구 금액은 서버 PAYPAL_PRICE_USD 와 같아야 한다.
const PRICE_USD = process.env.PAYPAL_PRICE_USD ?? '6.99';
// 국내 결제(PortOne) 위젯 — 영어판에서는 숨긴다(코드는 유지)
const SHOW_KR_CHECKOUT = false;
const PRICE = Number(process.env.PRICE ?? 4900);

export const metadata: Metadata = {
  title: 'Get your full report | ColorLab',
};

export default async function PayPage({ params, searchParams }: Props) {
  let session;
  try {
    session = await getTestSession(params.id);
  } catch {
    notFound();
  }

  if (session.is_paid) redirect(`/report/${params.id}`);
  if (!session.result_type) redirect('/test');

  // 페이월 최초 진입 기록 (실패해도 결제 흐름에 영향 없음)
  try {
    if (!session.reached_paywall) {
      await adminClient
        .from('test_sessions')
        .update({
          reached_paywall: true,
          paywall_reached_at: new Date().toISOString(),
        })
        .eq('id', params.id)
        .eq('reached_paywall', false);
    }
  } catch (e) {
    console.error('페이월 기록 실패 (무시):', e);
  }

  const colorType = session.result_type as PersonalColorType;
  const displayName = TYPE_DISPLAY[colorType];
  const failError = searchParams.error;

  return (
    <main className="min-h-screen bg-white pb-16 text-black dark:bg-black dark:text-white">
      <MetaPixelEvent event="InitiateCheckout" />
      <div className="mx-auto max-w-lg px-5">

        <div className="flex items-center justify-between py-4">
          <Link href="/" className="text-xl font-semibold tracking-tight">ColorLab</Link>
          <Link href={`/result/${params.id}`} className="text-[15px] text-fog underline-offset-4 hover:underline dark:text-neutral-400">
            Back to my result
          </Link>
        </div>

        <h1 className="mt-4 text-[2.25rem] font-bold leading-[1.05] tracking-[-0.02em]">Get your full report</h1>
        <p className="mt-2 text-[17px] text-fog dark:text-neutral-400">Tailored to your {displayName} result.</p>

        {/* 결제 실패 알림 (failUrl에서 리다이렉트 시) */}
        {failError && (
          <div className="mt-6 rounded-lg border border-red-300 px-4 py-3.5 text-[15px] text-red-700 dark:text-red-400">
            {failError === 'USER_CANCEL'
              ? 'Payment was canceled. Please try again.'
              : failError === 'amount_mismatch'
                ? "The payment amount didn't match. Please contact support."
                : failError === 'confirm_failed'
                  ? 'Something went wrong confirming your payment. Please contact support.'
                  : searchParams.message
                    ? `Payment error: ${decodeURIComponent(searchParams.message)}`
                    : `Something went wrong with your payment. (${failError})`}
          </div>
        )}

        {/* 주문 요약 */}
        <section className="mt-8 border-y border-line dark:border-neutral-800">
          <ul className="divide-y divide-line text-[15px] dark:divide-neutral-800">
            {[
              'Your type re-checked from your photo',
              'Your photo on your best and worst colors',
              'Makeup picks with shop links',
              'Hair and clothing colors',
              'Outfits for every season',
              'An answer to your own question',
            ].map((item) => (
              <li key={item} className="py-3">{item}</li>
            ))}
          </ul>
        </section>
        <div className="flex items-baseline justify-between py-5">
          <span className="text-[17px] font-semibold">Total</span>
          <span>
            <span className="text-2xl font-bold">${PRICE_USD}</span>
            <span className="ml-2 text-[15px] text-fog dark:text-neutral-400">USD, one time</span>
          </span>
        </div>

        {/* 결제 수단 선택 + 이메일 입력 (국내 결제, 영어판에서는 숨김) */}
        {SHOW_KR_CHECKOUT && (
          <div className="rounded-lg border border-line px-6 py-6">
            <PaymentWidget sessionId={params.id} amount={PRICE} />
          </div>
        )}

        {/* PayPal */}
        <section className="mt-2">
          <p className="mb-4 text-[15px] text-fog dark:text-neutral-400">
            Pay with PayPal, or with a debit or credit card. No PayPal account needed.
          </p>
          <PaypalButton sessionId={params.id} />
          <p className="mt-3 text-sm text-fog dark:text-neutral-400">Payments are processed securely by PayPal.</p>
        </section>

        {/* 다음 단계 — 결제 뒤 순서 */}
        <section className="mt-10 border-t border-line pt-8 dark:border-neutral-800">
          <h2 className="text-[1.375rem] font-bold">After you pay</h2>
          <ol className="mt-4 space-y-3 text-[15px]">
            {[
              'Take a selfie on the next screen. Light makeup is fine.',
              'Your phone checks the light before anything is sent.',
              'Your report is ready in about 1–2 minutes.',
            ].map((t, i) => (
              <li key={t} className="grid grid-cols-[1.5rem_1fr]">
                <span className="font-semibold tabular-nums">{i + 1}</span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-fog dark:text-neutral-400">
            Nobody on our team opens your photo, and we never save it.
          </p>
        </section>

        <dl className="mt-10 space-y-3 border-t border-line pt-8 text-sm dark:border-neutral-800">
          {[
            ['Access', 'View online and download the PDF right away. Downloads stay available for 3 months'],
            ['Email', 'We email the PDF to the address on your PayPal payment'],
            ['Refunds', 'Full refund within 7 days if you haven’t uploaded a photo yet. Once your report is created, refunds are for technical errors or duplicate charges only'],
            ['Contact', 'kumokiri@naver.com'],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[5rem_1fr] gap-x-3">
              <dt className="font-semibold">{k}</dt>
              <dd className="text-fog dark:text-neutral-400">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </main>
  );
}
