// DRAFT translation 2026-12-16 — needs legal review before launch
import type { Metadata } from 'next';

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
            The detailed personal color analysis report provided by ColorLab (the &ldquo;Company&rdquo;) is digital content
            and cannot be refunded once you have viewed it after payment.
          </p>
        </section>

        <section>
          {/* TODO(legal): US version needs review — 1-hour window here conflicts with the 24-hour window in /terms */}
          <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">2. When a Refund Is Available</h2>
          <ul className="ml-4 space-y-2">
            <li>• The report was not delivered properly because of a technical error</li>
            <li>• You have not viewed the report and you request a refund within 1 hour of payment</li>
            <li>• The analysis could not be completed because of a system error during photo upload or AI analysis</li>
            <li>• You were charged twice for the same product (refund applies to the duplicate charge only)</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">3. When a Refund Is Not Available</h2>
          <ul className="ml-4 space-y-2">
            <li>• You have viewed the report or downloaded the PDF</li>
            <li>• A simple change of mind or subjective dissatisfaction with the result</li>
            <li>• More than 1 hour has passed since payment and the analysis was completed normally</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">4. How to Request a Refund</h2>
          <ul className="ml-4 space-y-2">
            <li>• Email: kumokiri@naver.com</li>
            <li>• Phone: 010-2060-7039</li>
            <li>• Processing time: 3–5 business days (after we confirm the reason for the refund)</li>
            <li>• Please include: order number, the email used at checkout, and the reason for the refund</li>
          </ul>
        </section>

        <section>
          {/* TODO(legal): US version needs review — names Korean payment gateways; English checkout uses PayPal */}
          <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">5. Refund Processing</h2>
          <p className="mb-2">
            Refunds are issued to the original payment method and may take 3–7 business days depending on your card issuer.
          </p>
          <p>
            Cancellations are processed automatically through the payment gateway (KG Inicis / KakaoPay / Naver Pay),
            and a cancellation notice is sent to the email you entered at checkout.
          </p>
        </section>

        <section>
          {/* TODO(legal): US version needs review — cites Korea's Act on Consumer Protection in Electronic Commerce */}
          <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">6. Dispute Resolution</h2>
          <p>
            Any dispute about this refund policy will be resolved through mutual discussion between the Company and the member.
            If no agreement is reached, Korea&apos;s Act on the Consumer Protection in Electronic Commerce and related laws apply.
          </p>
        </section>

        <section className="mt-10 border-t border-gray-200 pt-6 dark:border-gray-700">
          {/* TODO(legal): US version needs review — Korean business registration details */}
          <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">Business Information</h2>
          <div className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
            <p>Business name: ColorLab</p>
            <p>Representative: Hyungjin Lee</p>
            <p>Business registration number: 602-18-96743</p>
            <p>Mail-order business report number: 2026-경기양주-1851</p>
            <p>Address: 704-103, 141 Samsung-ro 58beon-gil, Yangju-si, Gyeonggi-do, Republic of Korea</p>
            <p>Email: kumokiri@naver.com</p>
            <p>Phone: 010-2060-7039</p>
          </div>
        </section>

        <p className="mt-8 text-xs text-gray-500 dark:text-gray-400">
          This refund policy is effective as of May 27, 2026.
        </p>
      </div>
    </div>
  );
}
