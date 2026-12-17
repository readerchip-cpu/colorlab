// 2026-12-17 미국 출시용 검토본(Claude 검토, 변호사 검토 아님). 환불 기준은 /refund 와 같이 고친다.
import Link from 'next/link';
import type { Metadata } from 'next';
import BusinessInfo from '@/components/BusinessInfo';

export const metadata: Metadata = {
  title: 'Terms of Service | ColorLab',
};

const LAST_UPDATED = 'December 17, 2026';
const PRICE_LABEL = '$6.99 (USD)';

interface SectionProps {
  number: string;
  title: string;
  children: React.ReactNode;
}

function Section({ number, title, children }: SectionProps) {
  return (
    <section className="mb-10">
      <h2 className="mb-4 text-base font-bold text-gray-900">
        Article {number}. {title}
      </h2>
      <div className="space-y-3 text-sm leading-relaxed text-gray-600">
        {children}
      </div>
    </section>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p>{children}</p>;
}

function Notice({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-amber-100 bg-amber-50 p-4 text-sm leading-relaxed text-amber-800">
      {children}
    </div>
  );
}

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* 헤더 */}
      <div className="border-b border-gray-100 bg-white px-5 py-4">
        <div className="mx-auto flex max-w-2xl items-center gap-3">
          <Link href="/" className="text-sm font-semibold text-[#7C3AED]" aria-label="Back to home">
            ← ColorLab
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-5 py-10">
        <div className="mb-8">
          <h1 className="mb-1.5 text-2xl font-black text-gray-900">Terms of Service</h1>
          <p className="text-xs text-gray-400">Effective: {LAST_UPDATED} · Last updated: {LAST_UPDATED}</p>
        </div>

        <div className="mb-8 rounded-2xl border border-violet-100 bg-violet-50/60 p-5 text-sm leading-relaxed text-violet-800">
          These Terms set out the conditions and procedures for using the AI personal color analysis
          service provided by ColorLab (the &ldquo;Service&rdquo;), and the rights and obligations of users and the Service.
          By using the Service, you are deemed to have agreed to these Terms.
        </div>

        <Section number="1" title="Purpose and Scope of the Service">
          <P>
            ColorLab is a digital content service that identifies your personal color type through an online
            questionnaire and AI photo analysis, and provides personalized makeup, hair and fashion guidance.
          </P>
          <P>① <strong>Free service:</strong> a 10-question personal color quiz and a basic result</P>
          <P>② <strong>Paid service ({PRICE_LABEL}):</strong> a detailed report based on AI photo analysis
            (detailed type analysis, makeup, hair, fashion, seasonal styling and personalized advice)
          </P>
          <Notice>
            ⚠️ <strong>Disclaimer</strong><br />
            Results from this Service are <strong>for reference only</strong> and are based on AI algorithms and
            statistical methods. They do not replace an in-person analysis by a professional personal color consultant.
            Accuracy may vary depending on your answers and the quality of your photo.
          </Notice>
        </Section>

        <Section number="2" title="Eligibility and User Obligations">
          <P>
            You must be at least 18 years old to buy the paid report, or have a parent&apos;s or guardian&apos;s
            permission. The Service is not directed to children under 13, and you may not upload a photo of a child
            under 13.
          </P>
          <P>You may not:</P>
          <ul className="list-inside list-disc space-y-1 pl-1">
            <li>upload a photo of another person without their permission</li>
            <li>interfere with the operation of the Service or place excessive load on its servers</li>
            <li>redistribute analysis reports for commercial purposes without permission</li>
            <li>act in violation of the law or public order and morals</li>
          </ul>
        </Section>

        <Section number="3" title="Payment and Access">
          <P>① The paid report costs {PRICE_LABEL}, charged once through PayPal. There is no subscription and no recurring charge. Your card or bank may add its own foreign-transaction fee.</P>
          <P>② After payment, you can view and download the report linked to your session for at least 3 months from the payment date.</P>
          <P>③ Each payment covers one analysis for one person and may not be transferred to someone else. If our photo check rates your result as low confidence, you may run one free retake.</P>
          <P>④ If you lose your report link, email us from the address on your PayPal payment and we will resend it.</P>
        </Section>

        <Section number="4" title="Refund Policy">
          <div className="overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border-b border-gray-100 px-4 py-3 text-left font-semibold text-gray-700">Situation</th>
                  <th className="border-b border-gray-100 px-4 py-3 text-left font-semibold text-gray-700">Refund</th>
                </tr>
              </thead>
              <tbody className="text-sm text-gray-600">
                <tr className="border-b border-gray-50">
                  <td className="px-4 py-3">Paid, but you haven&apos;t uploaded a photo yet (within 7 days of payment)</td>
                  <td className="px-4 py-3 font-medium text-emerald-600">Full refund</td>
                </tr>
                <tr className="border-b border-gray-50">
                  <td className="px-4 py-3">After your report has been created</td>
                  <td className="px-4 py-3 text-gray-500">Generally non-refundable<br />(refunded for a technical error or a duplicate charge)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Report not generated due to a service failure</td>
                  <td className="px-4 py-3 font-medium text-emerald-600">Full refund or a new report</td>
                </tr>
              </tbody>
            </table>
          </div>
          <P>
            To request a refund, email{' '}
            <a href="mailto:kumokiri@naver.com" className="text-[#7C3AED] hover:underline">
              kumokiri@naver.com
            </a>{' '}
            with your PayPal transaction ID. We reply within 3 business days. Full details are in our{' '}
            <Link href="/refund" className="text-[#7C3AED] hover:underline">Refund Policy</Link>.
          </P>
        </Section>

        <Section number="5" title="Intellectual Property">
          <P>
            Copyright in all content of the Service (text, UI, algorithms and AI reports) belongs to ColorLab.
          </P>
          <P>
            You may use your report for personal purposes only. Commercial redistribution, sale or sharing is prohibited.
          </P>
          <P>
            However, you may share your result type name and representative colors on your personal social media.
          </P>
        </Section>

        <Section number="6" title="Changes to or Suspension of the Service">
          <P>
            The Service may change its content or temporarily suspend operation for operational or technical reasons.
            Important changes will be announced in advance within the Service.
          </P>
          <P>
            If the Service is discontinued, notice will be given at least 30 days in advance, and any unused payments will be refunded.
          </P>
        </Section>

        <Section number="7" title="Disclaimer of Liability">
          <Notice>
            This Service provides general guidance on personal color for reference purposes.
          </Notice>
          <P>① The Service does not guarantee the absolute accuracy of analysis results. It is a style guide, not medical or dermatological advice.</P>
          <P>② You are responsible for any purchase or treatment decisions you make based on the results.</P>
          <P>③ The Service is not responsible for data loss caused by the user.</P>
          <P>④ The Service is not responsible for interruptions caused by force majeure, such as natural disasters or network failures.</P>
          <P>⑤ Product suggestions link to ordinary store pages. We don&apos;t earn a commission, and the store&apos;s own terms and prices apply to anything you buy there.</P>
          <P>⑥ To the extent the law allows, our total liability to you for any claim is limited to the amount you paid for the report. Nothing in these Terms limits liability that cannot be limited by law.</P>
        </Section>

        <Section number="8" title="Dispute Resolution and Governing Law">
          <P>
            ColorLab is a business registered in the Republic of Korea, and these Terms are governed by Korean law.
            This does not take away any consumer protection that the law of the country or state where you live
            gives you and that cannot be waived by agreement, including your right to bring a claim in your local courts
            where that law allows it.
          </P>
          <P>
            If a problem comes up, please contact us first and we will try to resolve it within 30 days:{' '}
            <a href="mailto:kumokiri@naver.com" className="text-[#7C3AED] hover:underline">
              kumokiri@naver.com
            </a>
            .
          </P>
        </Section>

        <Section number="9" title="Changes to These Terms">
          <P>
            The Service may change these Terms when necessary, and will announce changes within the Service 7 days before they take effect.
            If you do not agree to the changed Terms, you may stop using the Service.
          </P>
        </Section>

        {/* 사업자 정보 */}
        <div className="mt-10 rounded-2xl border border-gray-100 bg-gray-50 p-5 dark:border-gray-700 dark:bg-gray-800/50">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
            Business Information
          </p>
          <BusinessInfo />
        </div>

        {/* 하단 네비게이션 */}
        <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-6 text-xs text-gray-400">
          <span>Effective: {LAST_UPDATED}</span>
          <Link href="/privacy" className="text-[#7C3AED] hover:underline">
            Privacy Policy →
          </Link>
        </div>
      </div>
    </main>
  );
}
