import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getTestSession } from '@/lib/utils/session';
import UploadZone from '@/components/upload/UploadZone';
import KarrotPixelEvent from '@/components/KarrotPixelEvent';
import MetaPixelEvent from '@/components/MetaPixelEvent';
import type { ReportData } from '@/types/report';

export const dynamic = 'force-dynamic';

interface Props {
  params: { id: string };
  searchParams: { retake?: string };
}

export const metadata: Metadata = {
  title: 'Upload your selfie',
};

export default async function UploadPage({ params, searchParams }: Props) {
  let session;
  try {
    session = await getTestSession(params.id);
  } catch {
    notFound();
  }

  console.log('[upload page] id:', params.id, '| is_paid:', session?.is_paid);

  if (!session.is_paid) redirect(`/pay/${params.id}`);

  // 리포트가 이미 있으면 업로드 화면을 다시 보여 주지 않는다(재분석 비용 방지).
  // 예외: 확신도 낮음 → 무료 재촬영 1회(?retake=1)
  let retake = false;
  if (session.report_content) {
    let retakeAvailable = false;
    try {
      retakeAvailable = Boolean((JSON.parse(session.report_content) as ReportData).photoCheck?.retakeAvailable);
    } catch { /* 깨진 리포트 */ }
    if (searchParams.retake === '1' && retakeAvailable && (session.analysis_count ?? 0) <= 1) retake = true;
    else redirect(`/report/${params.id}`);
  }

  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      {!retake && <KarrotPixelEvent event="Purchase" />}
      {!retake && <MetaPixelEvent event="Purchase" />}
      <div className="mx-auto max-w-lg px-5 pt-10">

        {/* 헤더 */}
        <div className="mb-8 flex items-center gap-3">
          <Link
            href={`/result/${params.id}`}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-500 shadow-sm transition-colors hover:text-gray-800"
            aria-label="Go back"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">Photo analysis</p>
            <h1 className="text-xl font-bold text-gray-900">Upload your selfie</h1>
          </div>
        </div>

        {/* ── 1. 안심 문구 배너 ── */}
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/30 dark:to-purple-900/20 rounded-2xl p-5 mb-6 border-l-4 border-purple-600">
          <div className="flex items-start gap-3">
            <span className="text-3xl flex-shrink-0">💄</span>
            <div className="flex-1">
              <p className="text-base font-bold text-gray-900 dark:text-white mb-2">
                No need to remove your makeup
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-3 leading-relaxed">
                Your photo is analyzed by AI to read your skin tone and undertone.
                Natural makeup is fine. Bold lip or eye colors can skew the result.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-white dark:bg-gray-800 text-xs text-gray-700 dark:text-gray-300 rounded-md">
                  🔒 Analyzed by AI
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-white dark:bg-gray-800 text-xs text-gray-700 dark:text-gray-300 rounded-md">
                  ⚡ We don&apos;t save it
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-white dark:bg-gray-800 text-xs text-gray-700 dark:text-gray-300 rounded-md">
                  📸 Take it now
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── 2. 업로드 가이드 ── */}
        <div className="mb-5 rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-sm font-bold text-gray-800">📸 What makes a good photo</h2>

          <div className="grid grid-cols-2 gap-3">
            {/* 올바른 예 */}
            <div>
              <div className="mb-2 flex h-32 items-center justify-center overflow-hidden rounded-2xl bg-amber-50">
                <span className="text-6xl flex-shrink-0" aria-hidden="true">😊</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-white">✓</span>
                <span className="text-xs font-semibold text-gray-700">Do</span>
              </div>
              <ul className="mt-1.5 space-y-0.5 text-xs text-gray-500">
                <li><span className="flex-shrink-0">👤</span> Face the camera</li>
                <li><span className="flex-shrink-0">✨</span> Daylight or bright light</li>
                <li><span className="flex-shrink-0">💄</span> Light makeup is OK</li>
              </ul>
            </div>

            {/* 잘못된 예 */}
            <div>
              <div className="mb-2 flex h-32 items-center justify-center overflow-hidden rounded-2xl bg-gray-100">
                <span className="text-6xl flex-shrink-0" aria-hidden="true">😷</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-red-400 text-[10px] font-bold text-white">✕</span>
                <span className="text-xs font-semibold text-gray-700">Avoid</span>
              </div>
              <ul className="mt-1.5 space-y-0.5 text-xs text-gray-500">
                <li><span className="flex-shrink-0">📐</span> Side or back views</li>
                <li><span className="flex-shrink-0">🌑</span> Dark or backlit photos</li>
                <li><span className="flex-shrink-0">🕶️</span> Sunglasses or face masks</li>
              </ul>
            </div>
          </div>

          <p className="mt-4 rounded-xl bg-violet-50 px-3 py-2.5 text-xs text-violet-600">
            💡 A front-facing selfie in daylight gives the most accurate result.
          </p>
        </div>

        {/* ── 3 & 4. 업로드 영역 + 분석 버튼 ── */}
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <UploadZone sessionId={params.id} retake={retake} defaultName={retake ? session.customer_name ?? '' : ''} />
        </div>
      </div>
    </main>
  );
}

