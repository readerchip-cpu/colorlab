// DRAFT translation 2026-12-16 — needs legal review before launch
import Link from 'next/link';
import type { Metadata } from 'next';
import BusinessInfo from '@/components/BusinessInfo';

export const metadata: Metadata = {
  title: 'Terms of Service | ColorLab',
};

const LAST_UPDATED = 'May 1, 2025';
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

        <Section number="2" title="User Obligations">
          <P>You may not:</P>
          <ul className="list-inside list-disc space-y-1 pl-1">
            <li>use another person&apos;s personal information (including photos) without permission</li>
            <li>interfere with the operation of the Service or place excessive load on its servers</li>
            <li>redistribute analysis reports for commercial purposes without permission</li>
            <li>act in violation of the law or public order and morals</li>
          </ul>
        </Section>

        <Section number="3" title="Payment and Access">
          {/* TODO(legal): US version needs review — English checkout uses PayPal, not PortOne */}
          <P>① To use the paid service, you must pay through the payment method provided in the Service (PortOne).</P>
          <P>② After payment, you can view and download the report linked to your session ID for 3 months from the payment date.</P>
          <P>③ Each payment applies to one session for one user and may not be transferred to a third party.</P>
          <P>④ If you lose your session ID (URL), you can request that it be resent to the email address you entered at checkout.</P>
        </Section>

        <Section number="4" title="Refund Policy">
          {/* TODO(legal): US version needs review — 24-hour window here conflicts with the 1-hour window on /refund */}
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
                  <td className="px-4 py-3">Paid but report not yet viewed (within 24 hours)</td>
                  <td className="px-4 py-3 font-medium text-emerald-600">Full refund</td>
                </tr>
                <tr className="border-b border-gray-50">
                  <td className="px-4 py-3">After viewing the report (service used)</td>
                  <td className="px-4 py-3 text-gray-500">Generally non-refundable<br />(refunded if caused by a service error)</td>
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
            with your order number. Requests are processed within 3 business days of receipt.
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
          <P>① The Service does not guarantee the absolute accuracy of analysis results.</P>
          <P>② You are responsible for any purchase or treatment decisions you make based on the results.</P>
          <P>③ The Service is not responsible for data loss caused by the user.</P>
          <P>④ The Service is not responsible for interruptions caused by force majeure, such as natural disasters or network failures.</P>
        </Section>

        <Section number="8" title="Dispute Resolution and Governing Law">
          {/* TODO(legal): US version needs review — Korean governing law / Seoul court jurisdiction */}
          <P>These Terms are governed by the laws of the Republic of Korea, and the Seoul Central District Court
            shall be the court of first instance for any dispute between the Service and users.</P>
          <P>
            If a dispute arises, we will first try to resolve it through{' '}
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
