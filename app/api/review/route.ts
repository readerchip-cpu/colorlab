import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { adminClient } from '@/lib/supabase/admin';
import { parsePaidReport } from '@/lib/utils/session';
import type { ReportData } from '@/types/report';

// 후기 저장. 리포트가 만들어진 결제 세션만 받는다(세션 id = 리포트 링크).
// 같은 세션은 한 건 — 다시 보내면 고친다. 저장되면 3일 뒤 후기 요청 메일 예약을 취소한다.
// Body: { sessionId, rating(1~5), comment?, displayName?, publishConsent?, source? }
export async function POST(request: Request) {
  let body: {
    sessionId?: string;
    rating?: number;
    comment?: string;
    displayName?: string;
    publishConsent?: boolean;
    source?: string;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const sessionId = body.sessionId ?? '';
  const rating = Number(body.rating);
  if (!/^[0-9a-f-]{36}$/i.test(sessionId) || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ error: 'Invalid review' }, { status: 400 });
  }
  const comment = (body.comment ?? '').trim().slice(0, 500) || null;
  const displayName = (body.displayName ?? '').trim().slice(0, 40) || null;
  const publishConsent = Boolean(body.publishConsent) && Boolean(comment);
  const source = body.source === 'email' ? 'email' : 'report';

  const { data: session } = await adminClient
    .from('test_sessions')
    .select('id, is_paid, result_type, report_content, review_email_id')
    .eq('id', sessionId)
    .single();
  const report = parsePaidReport<ReportData>(session?.report_content);
  if (!session?.is_paid || !report) {
    return NextResponse.json({ error: 'Report not found' }, { status: 404 });
  }
  const photoConfidence = report.photoCheck?.confidence ?? null;

  // 실제로 돈을 낸 결제가 없으면 무료 제공 리포트 → 후기에 「무료로 받음」 표시
  const { data: paid } = await adminClient
    .from('payments')
    .select('amount')
    .eq('session_id', sessionId)
    .eq('status', 'done')
    .gt('amount', 0)
    .limit(1);
  const incentivized = !paid?.length;

  const { error } = await adminClient.from('reviews').upsert(
    {
      session_id: sessionId,
      rating,
      comment,
      display_name: displayName,
      publish_consent: publishConsent,
      incentivized,
      result_type: session.result_type,
      photo_confidence: photoConfidence,
      source,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'session_id' },
  );
  if (error) {
    console.error('[review] save failed:', error);
    return NextResponse.json({ error: 'Save failed' }, { status: 500 });
  }

  // 아직 안 나간 후기 요청 메일은 취소(이미 나갔으면 실패해도 무시)
  if (session.review_email_id && process.env.RESEND_API_KEY) {
    try {
      await new Resend(process.env.RESEND_API_KEY).emails.cancel(session.review_email_id);
    } catch { /* 이미 발송됨 */ }
    await adminClient.from('test_sessions').update({ review_email_id: null }).eq('id', sessionId);
  }

  return NextResponse.json({ success: true });
}
