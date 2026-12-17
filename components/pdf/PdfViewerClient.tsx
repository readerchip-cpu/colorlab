'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useMemo } from 'react';
import { ArrowLeft, Download } from 'lucide-react';
import ReportPDF from './ReportPDF';
import type { ReportData } from '@/types/report';
import { TYPE_EN } from '@/lib/colorData';
import type { PersonalColorType } from '@/types';

// BlobProvider는 URL.createObjectURL 등 브라우저 API 사용 → SSR 비활성화
const BlobProvider = dynamic(
  () => import('@react-pdf/renderer').then(m => ({ default: m.BlobProvider })),
  { ssr: false },
);

interface Props {
  reportData: ReportData;
  sessionId: string;
  customerName?: string;
  createdAt: string;
}

function Spinner() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 bg-[#F5EFE7]">
      <div className="relative h-14 w-14">
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-line border-t-ink" />
        
      </div>
      <p className="text-sm font-medium text-fog">Creating your PDF…</p>
    </div>
  );
}

export default function PdfViewerClient({ reportData, sessionId, customerName, createdAt }: Props) {
  const colorType = TYPE_EN[reportData.meta.typeNameKr as PersonalColorType] ?? reportData.meta.typeName;
  const safeName = (customerName ?? '').replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, '_').substring(0, 20);
  const dateStr = createdAt.slice(0, 10).replace(/-/g, '');
  const fileName = safeName ? `ColorLab_${safeName}_${dateStr}.pdf` : `ColorLab_${colorType.replace(/\s/g, '_')}_${dateStr}.pdf`;
  const backHref = `/report/${sessionId}`;

  // useMemo로 doc을 안정화 — 재렌더마다 새 객체가 생성되지 않도록
  const doc = useMemo(
    () => (
      <ReportPDF
        data={reportData}
        sessionId={sessionId}
        createdAt={createdAt.slice(0, 10)}
      />
    ),
    [reportData, sessionId, createdAt],
  );

  return (
    <BlobProvider document={doc}>
      {({ url, loading, error }) => (
        <div className="flex h-screen flex-col bg-[#F5EFE7]">

          {/* ── 상단 툴바 ── */}
          <div className="relative flex h-14 flex-shrink-0 items-center justify-between border-b border-[#ECE3D8] bg-cream px-4">
            <Link
              href={backHref}
              className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-fog transition hover:bg-sand"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to report
            </Link>

            <span className="absolute left-1/2 -translate-x-1/2 hidden text-sm font-bold text-ink sm:block">
              {colorType} Report
            </span>

            {/* 다운로드: blob URL을 href로, download 속성으로 파일명 지정 */}
            <a
              href={url ?? undefined}
              download={fileName}
              aria-disabled={loading || !url}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-cream transition ${
                loading || !url
                  ? 'pointer-events-none bg-edge'
                  : 'bg-ink hover:bg-ink/90'
              }`}
            >
              <Download className="h-4 w-4" />
              {loading ? 'Creating…' : 'Download PDF'}
            </a>
          </div>

          {/* ── 본문: 로딩 스피너 or PDF iframe ── */}
          <div className="flex-1 overflow-hidden">
            {error ? (
              <div className="flex h-full items-center justify-center text-red-500 text-sm">
                Something went wrong while creating the PDF. Please refresh the page.
              </div>
            ) : loading || !url ? (
              <Spinner />
            ) : (
              // blob URL은 브라우저 네이티브 PDF 뷰어로 표시
              <iframe
                src={url}
                title={`${colorType} Report`}
                width="100%"
                height="100%"
                style={{ border: 'none' }}
              />
            )}
          </div>

        </div>
      )}
    </BlobProvider>
  );
}
