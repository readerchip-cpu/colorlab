// 2026-12-17 미국 출시용 검토본(Claude 검토, 변호사 검토 아님). 환불 기준은 /terms 제4조와 같아야 한다.
import type { Metadata } from 'next';
import BusinessInfo, { BIZ } from '@/components/BusinessInfo';

export const metadata: Metadata = {
  title: 'Refund Policy - ColorLab',
  description: 'Refund policy for the ColorLab detailed personal color analysis report',
};

export default function RefundPolicyPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="mb-10 text-3xl font-bold text-gray-900 dark:text-white">Refund Policy</h1>

      <div className="space-y-8 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
        <section>
          <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">1. General Principle</h2>
          <p>
            The ColorLab report is digital content that our AI creates for you after you upload a photo. Once your
            report has been created, it can&apos;t be returned, so refunds after that point are limited to the cases
            below.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">2. When You Get a Full Refund</h2>
          <ul className="ml-4 space-y-2">
            <li>• You paid but haven&apos;t uploaded a photo yet, and you ask within 7 days of payment</li>
            <li>• A technical error kept your report from being created or delivered, and we can&apos;t fix it with a new report</li>
            <li>• You were charged twice for the same report (we refund the duplicate charge)</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">3. When a Refund Isn&apos;t Available</h2>
          <ul className="ml-4 space-y-2">
            <li>• Your report was created normally and you changed your mind or disagree with the result</li>
            <li>• More than 7 days have passed since payment and you haven&apos;t uploaded a photo</li>
          </ul>
          <p className="mt-3">
            If you think lighting or your camera threw off the result, use the free retake offered in your report
            when our photo check rates it as low confidence.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">4. How to Request a Refund</h2>
          <ul className="ml-4 space-y-2">
            <li>• Email {BIZ.email} with your PayPal transaction ID, the email on your PayPal payment and the reason</li>
            <li>• We reply within 3 business days</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">5. How Refunds Are Paid</h2>
          <p>
            Approved refunds go back to your PayPal account or the card you paid with through PayPal. PayPal usually
            shows the refund right away; a card may take 5–10 business days to show it.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">6. If We Can&apos;t Agree</h2>
          <p>
            Please contact us first. If we can&apos;t resolve it, you keep any rights you have under PayPal&apos;s Buyer
            Protection and under the consumer protection laws that apply to you.
          </p>
        </section>

        <section className="mt-10 border-t border-gray-200 pt-6 dark:border-gray-700">
          <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">Business Information</h2>
          <BusinessInfo />
        </section>

        <p className="mt-8 text-xs text-gray-500 dark:text-gray-400">
          This refund policy is effective as of December 17, 2026.
        </p>
      </div>
    </div>
  );
}
