import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getTestSession } from '@/lib/utils/session';
import UploadZone from '@/components/upload/UploadZone';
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
    <main className="min-h-screen bg-white pb-16 text-black dark:bg-black dark:text-white">
      {!retake && <MetaPixelEvent event="Purchase" />}
      <div className="mx-auto max-w-lg px-5">

        <div className="flex items-center justify-between py-4">
          <Link href="/" className="text-xl font-semibold tracking-tight">ColorLab</Link>
          <Link href={`/result/${params.id}`} className="text-[15px] text-fog underline-offset-4 hover:underline dark:text-neutral-400">
            Back
          </Link>
        </div>

        <h1 className="mt-4 text-[2.25rem] font-bold leading-[1.05] tracking-[-0.02em]">
          {retake ? 'Retake your selfie' : 'Add your selfie'}
        </h1>
        <p className="mt-2 text-[17px] leading-relaxed text-fog dark:text-neutral-400">
          The AI reads your skin tone and undertone from it. Natural makeup is fine; a bold lip or eye color can skew
          the result.
        </p>

        {/* 좋은 사진 예시 — 시연 사진 */}
        <section className="mt-8 grid grid-cols-[7.5rem_1fr] gap-4">
          <div className="relative aspect-[3/4] overflow-hidden bg-[#8f8f8f]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/demo/drape-white.webp"
              alt="Example of a good selfie: facing the camera in even light"
              className="h-full w-full object-cover object-[50%_25%]"
            />
            <span className="absolute left-2 top-1.5 text-[10px] text-white/85">Demo image</span>
          </div>
          <div className="text-[15px]">
            <p className="font-semibold">What works</p>
            <ul className="mt-1 space-y-0.5 text-fog dark:text-neutral-400">
              <li>Facing the camera</li>
              <li>Daylight from a window</li>
              <li>Hair off your face</li>
            </ul>
            <p className="mt-3 font-semibold">What doesn’t</p>
            <ul className="mt-1 space-y-0.5 text-fog dark:text-neutral-400">
              <li>Yellow room light or backlight</li>
              <li>Side views</li>
              <li>Sunglasses or a mask</li>
            </ul>
          </div>
        </section>

        <p className="mt-6 border-t border-line pt-4 text-sm text-fog dark:border-neutral-800 dark:text-neutral-400">
          Nobody on our team opens your photo, and we never save it.{' '}
          <Link href="/privacy#photos" className="underline underline-offset-4">Photo policy</Link>
        </p>

        {/* 업로드 영역 + 분석 버튼 */}
        <div className="mt-8">
          <UploadZone sessionId={params.id} retake={retake} defaultName={retake ? session.customer_name ?? '' : ''} />
        </div>
      </div>
    </main>
  );
}
