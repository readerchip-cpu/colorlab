import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const C = {
  brand:      '#7C3AED',
  brandDark:  '#5B21B6',
  brandLight: '#F5F3FF',
  bg:         '#FAF8F3',
  card:       '#FFFFFF',
  text:       '#2A2A2A',
  muted:      '#6B7280',
  border:     '#EDE9E1',
} as const;

interface SendReportData {
  sessionId:     string;
  typeName:      string;   // 영문 타입명 (예: Spring Light)
  typeNameKr:    string;   // 한글 타입명 (예: 봄 라이트)
  reportUrl:     string;   // 웹 결과 페이지
  pdfUrl:        string;   // PDF 직접 다운로드 링크
  customerName?: string;   // 사용자 이름 (선택)
}

function buildHtml(data: SendReportData): string {
  const { typeName, reportUrl, pdfUrl } = data;

  return /* html */ `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>Your ColorLab personal color report</title>
</head>
<body style="margin:0;padding:0;background:${C.bg};font-family:-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;color:${C.text};">

  <table width="100%" cellpadding="0" cellspacing="0" style="background:${C.bg};padding:48px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">

          <!-- 로고 -->
          <tr>
            <td style="padding-bottom:28px;text-align:center;">
              <table cellpadding="0" cellspacing="0" style="display:inline-table;">
                <tr>
                  <td style="width:9px;height:9px;border-radius:50%;background:${C.brand};vertical-align:middle;"></td>
                  <td style="padding-left:7px;font-size:19px;font-weight:900;color:${C.brand};letter-spacing:-0.5px;vertical-align:middle;">ColorLab</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- 메인 카드 -->
          <tr>
            <td style="background:${C.card};border-radius:20px;overflow:hidden;box-shadow:0 4px 28px rgba(124,58,237,0.09);">

              <!-- 카드 헤더 (보라 그라데이션) -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:linear-gradient(135deg,${C.brand} 0%,${C.brandDark} 100%);padding:32px 40px;text-align:center;">
                    <p style="margin:0 0 6px;font-size:11px;font-weight:600;color:rgba(255,255,255,0.65);letter-spacing:0.15em;text-transform:uppercase;">Personal Color Analysis</p>
                    <h1 style="margin:0;font-size:22px;font-weight:900;color:#FFFFFF;line-height:1.35;">
                      Your report is ready 🎨
                    </h1>
                  </td>
                </tr>
              </table>

              <!-- 본문 -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:36px 40px 40px;">

                    <p style="margin:0 0 6px;font-size:15px;font-weight:700;color:${C.text};">Hi${data.customerName ? ` ${data.customerName}` : ''},</p>
                    <p style="margin:0 0 24px;font-size:14px;line-height:1.8;color:${C.muted};">
                      Your personal color analysis is complete.<br />
                      View your color report online or download the PDF.
                    </p>

                    <!-- 타입 강조 박스 -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                      <tr>
                        <td style="background:${C.bg};border:1.5px solid ${C.border};border-radius:14px;padding:20px 24px;text-align:center;">
                          <p style="margin:0 0 4px;font-size:11px;font-weight:600;color:${C.brand};letter-spacing:0.12em;text-transform:uppercase;">YOUR PERSONAL COLOR</p>
                          <p style="margin:0 0 2px;font-size:28px;font-weight:900;color:${C.text};letter-spacing:-0.5px;">${typeName}</p>
                          <p style="margin:0;font-size:13px;font-weight:500;color:${C.muted};">Korean 8-season method</p>
                        </td>
                      </tr>
                    </table>

                    <!-- 버튼 2개 -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                      <tr>
                        <!-- 웹 결과 보기 -->
                        <td width="48%" style="padding-right:6px;">
                          <a href="${reportUrl}"
                             style="display:block;background:${C.brand};color:#FFFFFF;font-size:14px;font-weight:700;padding:15px 8px;border-radius:12px;text-decoration:none;text-align:center;letter-spacing:0.01em;">
                            View report
                          </a>
                        </td>
                        <!-- Download PDF -->
                        <td width="4%"></td>
                        <td width="48%" style="padding-left:6px;">
                          <a href="${pdfUrl}"
                             style="display:block;background:${C.bg};border:1.5px solid ${C.brand};color:${C.brand};font-size:14px;font-weight:700;padding:15px 8px;border-radius:12px;text-decoration:none;text-align:center;letter-spacing:0.01em;">
                            Download PDF
                          </a>
                        </td>
                      </tr>
                    </table>

                    <!-- 안내 박스 -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                      <tr>
                        <td style="background:${C.brandLight};border-radius:12px;padding:15px 18px;">
                          <p style="margin:0;font-size:12.5px;line-height:1.75;color:${C.brandDark};">
                            🔗 These links stay active for 3 months from your purchase.<br />
                            📱 Open them on any phone or computer.
                          </p>
                        </td>
                      </tr>
                    </table>

                    <!-- 구분선 -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
                      <tr><td style="border-top:1px solid ${C.border};"></td></tr>
                    </table>

                    <!-- URL 텍스트 폴백 -->
                    <p style="margin:0 0 8px;font-size:11.5px;color:#9CA3AF;line-height:1.6;">
                      If the buttons don't show, copy a link below into your browser.
                    </p>
                    <p style="margin:0 0 4px;font-size:11px;color:#9CA3AF;">
                      Report: <a href="${reportUrl}" style="color:${C.brand};word-break:break-all;">${reportUrl}</a>
                    </p>
                    <p style="margin:0;font-size:11px;color:#9CA3AF;">
                      PDF: <a href="${pdfUrl}" style="color:${C.brand};word-break:break-all;">${pdfUrl}</a>
                    </p>

                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- 푸터 -->
          <tr>
            <td style="padding:24px 8px 0;text-align:center;">
              <p style="margin:0 0 5px;font-size:11.5px;color:#9CA3AF;">
                This email was sent automatically when your ColorLab analysis finished.
              </p>
              <p style="margin:0;font-size:11px;color:#D1D5DB;">© 2026 ColorLab. All rights reserved.</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>`.trim();
}

export async function sendReport(
  to: string,
  data: SendReportData,
): Promise<void> {
  const sendPromise = resend.emails.send({
    from: process.env.FROM_EMAIL!,
    to,
    subject: `Your ${data.typeName} color report is ready${data.customerName ? `, ${data.customerName}` : ''}`,
    html: buildHtml(data),
  });

  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error('Resend timeout (10s)')), 10_000);
  });

  const result = await Promise.race([sendPromise, timeoutPromise]);

  if (result.error) {
    console.error('[sendReport] Resend 에러:', result.error);
    throw new Error(result.error.message || 'Resend send failed');
  }
}

/** @deprecated use sendReport instead */
export async function sendReportEmail(to: string, sessionId: string): Promise<void> {
  const base = process.env.NEXT_PUBLIC_BASE_URL!;
  await sendReport(to, {
    sessionId,
    typeName:   '',
    typeNameKr: '퍼스널컬러',
    reportUrl:  `${base}/report/${sessionId}`,
    pdfUrl:     `${base}/report/${sessionId}`,
  });
}
