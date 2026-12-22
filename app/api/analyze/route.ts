import { NextResponse } from 'next/server';
import { generateReportData, type ReportImage } from '@/lib/anthropic/client';
import { getTestSession, saveReportContent, recordPhotoConsent, parsePaidReport } from '@/lib/utils/session';
import { getEmailBySessionId } from '@/lib/utils/payment';
import { sendReport } from '@/lib/email/sendReport';
import { scheduleReviewRequest } from '@/lib/email/sendReviewRequest';
import { TYPE_EN } from '@/lib/colorData';
import { validateProductCoverage } from '@/lib/data/cosmetics';
import { buildPhotoCheck } from '@/lib/photo/consistency';
import { adminClient } from '@/lib/supabase/admin';
import type { PersonalColorType } from '@/types';
import type { ReportData } from '@/types/report';

if (process.env.NODE_ENV === 'development') {
  validateProductCoverage();
}

export const maxDuration = 300;
export const dynamic = 'force-dynamic';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
type AllowedMime = (typeof ALLOWED_TYPES)[number];
const MAX_FILE_BYTES = 3 * 1024 * 1024;   // 장당 (브라우저에서 1280px 로 줄여 보낸다)
const MAX_TOTAL_BYTES = 4 * 1024 * 1024;  // Vercel 요청 본문 4.5MB 한도 아래
const MAX_PHOTOS = 3;
const WARNING_CODES = new Set(['too_dark', 'too_bright', 'uneven_light', 'warm_cast', 'cool_cast', 'green_cast']);

function isAllowedMime(type: string): type is AllowedMime {
  return (ALLOWED_TYPES as readonly string[]).includes(type);
}

function parseWarnings(raw: FormDataEntryValue | null, count: number): string[][] {
  try {
    const arr = JSON.parse(typeof raw === 'string' ? raw : '[]');
    if (!Array.isArray(arr)) return [];
    return Array.from({ length: count }, (_, i) =>
      Array.isArray(arr[i]) ? arr[i].filter((c: unknown) => typeof c === 'string' && WARNING_CODES.has(c)) : [],
    );
  } catch {
    return [];
  }
}

export async function POST(request: Request) {
  let images: ReportImage[] = [];
  let claimed: { sessionId: string; prior: number } | null = null;

  try {
    const formData = await request.formData();
    const sessionId = formData.get('session_id');
    const imageFiles = formData.getAll('image').filter((f): f is File => f instanceof File);
    const freeConcernRaw = formData.get('free_concern');
    const freeConcern = typeof freeConcernRaw === 'string' ? freeConcernRaw.trim().slice(0, 200) : undefined;
    const customerNameRaw = formData.get('customer_name');
    const customerName = typeof customerNameRaw === 'string' ? customerNameRaw.trim().slice(0, 30) : '';
    const isRetake = formData.get('retake') === 'yes';

    if (typeof sessionId !== 'string' || !sessionId) {
      return NextResponse.json({ error: 'session_id is required' }, { status: 400 });
    }
    if (imageFiles.length === 0) {
      return NextResponse.json({ error: 'image file is required' }, { status: 400 });
    }
    if (imageFiles.length > MAX_PHOTOS) {
      return NextResponse.json({ error: `Up to ${MAX_PHOTOS} photos` }, { status: 400 });
    }
    // 사진 정책: 명시적 동의 없이는 사진을 받지 않는다
    if (formData.get('photo_consent') !== 'yes') {
      return NextResponse.json({ error: 'Photo consent is required' }, { status: 400 });
    }

    const session = await getTestSession(sessionId);
    if (!session.is_paid) {
      return NextResponse.json({ error: 'Payment required' }, { status: 401 });
    }

    let total = 0;
    for (const f of imageFiles) {
      if (!isAllowedMime(f.type)) {
        return NextResponse.json({ error: 'Unsupported image format. Use JPEG, PNG, or WebP.' }, { status: 415 });
      }
      if (f.size > MAX_FILE_BYTES) {
        return NextResponse.json({ error: 'File too large.' }, { status: 413 });
      }
      total += f.size;
    }
    if (total > MAX_TOTAL_BYTES) {
      return NextResponse.json({ error: 'Photos too large.' }, { status: 413 });
    }

    // 분석 횟수 제한: 첫 분석 1회 + 본인이 원할 때 무료 재분석 1회
    const prior = session.analysis_count ?? 0;
    const existing = parsePaidReport<ReportData>(session.report_content);
    if (existing) {
      const retakeAvailable = Boolean(existing.photoCheck?.retakeAvailable);
      if (!(isRetake && retakeAvailable && prior <= 1)) {
        return NextResponse.json({ error: 'Report already created' }, { status: 409 });
      }
    }
    // 동시에 두 번 눌러도 한 번만 돌도록 낙관적 잠금으로 횟수를 먼저 올린다
    const { data: claimRows, error: claimErr } = await adminClient
      .from('test_sessions')
      .update({ analysis_count: prior + 1 })
      .eq('id', sessionId)
      .eq('analysis_count', prior)
      .select('id');
    if (claimErr) throw claimErr;
    if (!claimRows?.length) {
      return NextResponse.json({ error: 'Analysis already running' }, { status: 409 });
    }
    claimed = { sessionId, prior };

    await recordPhotoConsent(sessionId);

    // 서버 메모리에서만 base64 변환 (파일 저장 없음)
    images = await Promise.all(imageFiles.map(async f => ({
      data: Buffer.from(await f.arrayBuffer()).toString('base64'),
      mediaType: f.type as AllowedMime,
    })));

    const colorType = session.result_type as PersonalColorType;
    const reportData = (await generateReportData(
      session.answers,
      colorType,
      customerName,
      images,
      freeConcern || session.free_concern || undefined,
    )) as unknown as ReportData;

    // base64 즉시 해제 (GC 대상)
    images = [];

    reportData.photoCheck = buildPhotoCheck({
      aiPhotos: (reportData.photoCheck as { photos?: unknown } | undefined)?.photos,
      photoCount: imageFiles.length,
      quizType: colorType,
      deviceWarnings: parseWarnings(formData.get('photo_warnings'), imageFiles.length),
      priorAnalyses: prior,
    });

    await saveReportContent(sessionId, JSON.stringify(reportData), customerName);
    claimed = null;

    // 첫 분석 완료 때만 이메일 — 실패해도 응답은 정상 반환
    if (prior === 0) {
      try {
        const email = await getEmailBySessionId(sessionId);
        if (email) {
          const base = process.env.NEXT_PUBLIC_BASE_URL ?? '';
          await sendReport(email, {
            customerName,
            sessionId,
            typeName:   TYPE_EN[colorType] ?? colorType,
            typeNameKr: colorType,
            reportUrl:  `${base}/report/${sessionId}`,
            pdfUrl:     `${base}/report/${sessionId}/pdf`,
          });
          // 3일 뒤 후기 요청 1통 예약 — 실패해도 리포트에는 영향 없음
          const reviewEmailId = await scheduleReviewRequest(email, {
            sessionId,
            typeName: TYPE_EN[colorType] ?? colorType,
            customerName,
          });
          if (reviewEmailId) {
            await adminClient.from('test_sessions').update({ review_email_id: reviewEmailId }).eq('id', sessionId);
          }
        } else {
          console.warn('[Analyze] payments에서 이메일 조회 실패, 발송 스킵');
        }
      } catch (emailErr) {
        console.error('[Analyze] 이메일 발송 실패 (응답은 정상):', emailErr);
      }
    }

    return NextResponse.json({ redirectUrl: `/report/${sessionId}` });

  } catch (err) {
    images = [];
    console.error('Analyze error:', err);
    // 실패하면 횟수를 되돌려 다시 시도할 수 있게 한다
    if (claimed) {
      await adminClient
        .from('test_sessions')
        .update({ analysis_count: claimed.prior })
        .eq('id', claimed.sessionId)
        .eq('analysis_count', claimed.prior + 1)
        .then(({ error }) => { if (error) console.error('[Analyze] 횟수 복구 실패:', error); });
    }
    return NextResponse.json(
      { error: 'Analysis failed. Please try again.' },
      { status: 500 },
    );
  }
}
