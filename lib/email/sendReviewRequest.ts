import { Resend } from 'resend';

// 리포트 발송 3일 뒤 후기 요청 메일 1통(Resend 예약 발송).
// 그 전에 리포트에서 후기를 남기면 /api/review 가 예약을 취소한다.
// 대가(할인·환불)는 걸지 않는다 — 좋은 후기만 고르는 조건도 없다(FTC).

const DELAY_MS = 3 * 24 * 60 * 60 * 1000;

interface ReviewRequestData {
  sessionId: string;
  typeName: string;      // 영문 타입명 (예: Deep Winter)
  customerName?: string;
}

function buildHtml(base: string, d: ReviewRequestData): string {
  const link = (n: number) => `${base}/report/${d.sessionId}?rate=${n}&from=email#review`;
  const hi = d.customerName ? `Hi ${d.customerName},` : 'Hi,';
  const buttons = [1, 2, 3, 4, 5]
    .map(
      (n) => `<td style="padding:0 4px;"><a href="${link(n)}" style="display:inline-block;width:44px;height:44px;line-height:44px;border:1px solid #2A1F1A;border-radius:22px;text-align:center;font-size:16px;font-weight:600;color:#2A1F1A;text-decoration:none;">${n}</a></td>`,
    )
    .join('');

  return /* html */ `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:0;background:#F5EFE7;font-family:Helvetica,Arial,sans-serif;color:#2A1F1A;">
  <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:#F5EFE7;">
    <tr><td align="center" style="padding:40px 16px;">
      <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="max-width:520px;">
        <tr><td style="font-family:Georgia,serif;font-size:24px;padding-bottom:28px;">ColorLab</td></tr>
        <tr><td style="font-size:16px;line-height:1.6;">
          <p style="margin:0 0 16px;">${hi}</p>
          <p style="margin:0 0 16px;">A few days ago you got your ColorLab report (${d.typeName}). Now that you&rsquo;ve had time to try the colors, did the result feel right?</p>
          <p style="margin:0 0 12px;">Tap a number: 1 is &ldquo;not at all&rdquo;, 5 is &ldquo;spot on&rdquo;.</p>
        </td></tr>
        <tr><td style="padding:8px 0 24px;">
          <table cellpadding="0" cellspacing="0" role="presentation"><tr>${buttons}</tr></table>
        </td></tr>
        <tr><td style="font-size:14px;line-height:1.6;color:#6A5D55;">
          <p style="margin:0 0 16px;">Your answer goes to us only. We&rsquo;ll show a comment on our website only if you tick the box that says we may.</p>
          <p style="margin:0;">This is the only follow-up we&rsquo;ll send about this report. Questions: kumokiri@naver.com</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`.trim();
}

/** 3일 뒤 발송을 예약하고 Resend 메일 id 를 돌려준다(취소용). */
export async function scheduleReviewRequest(to: string, d: ReviewRequestData): Promise<string | null> {
  const base = process.env.NEXT_PUBLIC_BASE_URL ?? '';
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { data, error } = await resend.emails.send({
    from: process.env.FROM_EMAIL!,
    to,
    subject: `Did your ${d.typeName} result feel right?`,
    html: buildHtml(base, d),
    scheduledAt: new Date(Date.now() + DELAY_MS).toISOString(),
  });
  if (error) {
    console.error('[reviewRequest] schedule failed:', error);
    return null;
  }
  return data?.id ?? null;
}
