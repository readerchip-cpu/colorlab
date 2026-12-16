import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getTestSession } from '@/lib/utils/session';
import { TYPE_DISPLAY } from '@/lib/colorData';
import PaymentWidget from '@/components/payment/PaymentWidget';
import PaypalButton from '@/components/pay/PaypalButton';
import MetaPixelEvent from '@/components/MetaPixelEvent';
import KarrotPixelEvent from '@/components/KarrotPixelEvent';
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
    <main className="min-h-screen bg-gray-50 pb-16 dark:bg-gray-950">
      <MetaPixelEvent event="InitiateCheckout" />
      <KarrotPixelEvent event="InitiateCheckout" />
      <div className="mx-auto max-w-lg px-5 pt-10">

        {/* 헤더 */}
        <div className="mb-8 flex items-center gap-3">
          <Link
            href={`/result/${params.id}`}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-500 shadow-sm transition-colors hover:text-gray-800 dark:bg-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
            aria-label="Back"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">Checkout</p>
            <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Get your full report</h1>
          </div>
        </div>

        {/* 결제 실패 알림 (failUrl에서 리다이렉트 시) */}
        {failError && (
          <div className="mb-5 rounded-2xl border border-red-100 bg-red-50 px-4 py-3.5 text-sm text-red-600 dark:border-red-800/50 dark:bg-red-900/20 dark:text-red-400">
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

        {/* 상단 안심 안내 배너 */}
        <div className="mb-5 rounded-3xl bg-gradient-to-br from-purple-600 to-purple-700 dark:from-purple-700 dark:to-purple-900 p-6 shadow-xl text-white">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full mb-4">
            <span className="text-sm">💡</span>
            <span className="text-xs font-bold">Before you start</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black mb-3 leading-tight">
            All it takes is<br />
            one selfie
          </h2>
          <p className="text-sm sm:text-base text-white/90 mb-6 leading-relaxed">
            Your photo is analyzed by AI, together with your quiz answers,<br />
            to read your skin tone and undertone
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 border border-white/20">
              <div className="text-xl mb-1.5">💄</div>
              <p className="text-xs font-bold mb-0.5">Light makeup is fine</p>
              <p className="text-[11px] text-white/80 leading-tight">Bare skin works best</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 border border-white/20">
              <div className="text-xl mb-1.5">📸</div>
              <p className="text-xs font-bold mb-0.5">Take it now</p>
              <p className="text-[11px] text-white/80 leading-tight">No prep needed</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 border border-white/20">
              <div className="text-xl mb-1.5">🔒</div>
              <p className="text-xs font-bold mb-0.5">Automated analysis</p>
              <p className="text-[11px] text-white/80 leading-tight">No one reviews it by hand</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 border border-white/20">
              <div className="text-xl mb-1.5">⚡</div>
              <p className="text-xs font-bold mb-0.5">Not stored</p>
              <p className="text-[11px] text-white/80 leading-tight">Discarded after analysis</p>
            </div>
          </div>
        </div>

        {/* 주문 요약 */}
        <div className="mb-5 overflow-hidden rounded-3xl bg-white shadow-sm dark:bg-gray-800">
          {/* 상품 정보 */}
          <div className="border-b border-gray-50 px-6 py-5 dark:border-gray-700">
            <div className="mb-1 flex items-start justify-between gap-3">
              <div>
                <p className="font-bold text-gray-900 dark:text-gray-100">ColorLab Full Personal Color Report</p>
                <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">Tailored to your {displayName} result</p>
              </div>
              <span className="mt-0.5 flex-shrink-0 rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-semibold text-violet-700 dark:bg-violet-900/30 dark:text-violet-300">
                1 report
              </span>
            </div>
          </div>

          {/* 포함 항목 */}
          <div className="border-b border-gray-50 px-6 py-4 dark:border-gray-700">
            <p className="mb-2.5 text-xs font-semibold text-gray-400 dark:text-gray-500">What you get</p>
            <ul className="space-y-1.5">
              {[
                'Photo-based re-check of your type',
                'Makeup color picks',
                'Hair color guide',
                'Clothing color palette',
                'Styling for every season',
                'Personal advice for your question',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <span className="text-violet-400">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* 금액 */}
          <div className="px-6 py-5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-gray-900 dark:text-gray-100">Total</span>
              <div className="text-right">
                <span className="text-2xl font-black text-violet-700 dark:text-violet-400">
                  ${PRICE_USD}
                </span>
                <p className="text-xs text-gray-400 dark:text-gray-500">USD · one-time payment</p>
              </div>
            </div>
          </div>
        </div>

        {/* 결제 수단 선택 + 이메일 입력 (국내 결제, 영어판에서는 숨김) */}
        {SHOW_KR_CHECKOUT && (
          <div className="rounded-3xl bg-white px-6 py-6 shadow-sm dark:bg-gray-800">
            <PaymentWidget sessionId={params.id} amount={PRICE} />
          </div>
        )}

        {/* PayPal */}
        <div className="mt-4 rounded-3xl bg-white px-6 py-6 shadow-sm dark:bg-gray-800">
          <div className="mb-2 flex items-center gap-2">
            <span className="text-sm font-bold text-gray-900 dark:text-gray-100">Pay with PayPal or card</span>
            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-600 dark:bg-blue-900/30 dark:text-blue-300">
              USD ${PRICE_USD}
            </span>
          </div>
          <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">
            No PayPal account needed. You can pay with a debit or credit card.
          </p>
          <PaypalButton sessionId={params.id} />
        </div>

        <p className="mt-5 text-center text-xs text-gray-400 dark:text-gray-500">
          Payments are processed securely by PayPal
        </p>

        {/* 서비스 제공 안내 */}
        <div className="mt-5 rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
          <p className="mb-3 text-sm font-bold text-gray-900 dark:text-white">How it works</p>
          <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-400">
            <li>
              <strong className="text-gray-900 dark:text-gray-200">Delivery:</strong>
              <span className="ml-1">View your report online and download the PDF right after payment</span>
            </li>
            <li>
              <strong className="text-gray-900 dark:text-gray-200">Access:</strong>
              <span className="ml-1">Available right away; downloads stay available for 3 months from payment</span>
            </li>
            <li>
              <strong className="text-gray-900 dark:text-gray-200">Email:</strong>
              <span className="ml-1">We email the PDF report to the address on your PayPal payment</span>
            </li>
            <li>
              <strong className="text-gray-900 dark:text-gray-200">Refunds:</strong>
              <span className="ml-1">Because the report is digital content, it can't be refunded once viewed. If a technical error keeps you from getting your report, you'll get a full refund.</span>
            </li>
            <li>
              <strong className="text-gray-900 dark:text-gray-200">Contact:</strong>
              <span className="ml-1">kumokiri@naver.com</span>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
