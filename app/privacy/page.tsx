// 2026-12-17 미국 출시용 검토본(Claude 검토, 변호사 검토 아님). 추적 도구(layout.tsx)나 처리 업체가 바뀌면 제1·4·8조를 같이 고친다.
import Link from 'next/link';
import type { Metadata } from 'next';
import BusinessInfo from '@/components/BusinessInfo';

export const metadata: Metadata = {
  title: 'Privacy Policy | ColorLab',
};

const LAST_UPDATED = 'December 17, 2026';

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

function Table({ rows }: { rows: [string, string][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-100">
      <table className="w-full text-xs">
        <thead>
          <tr className="bg-gray-50">
            <th className="border-b border-gray-100 px-4 py-3 text-left font-semibold text-gray-700">
              Item
            </th>
            <th className="border-b border-gray-100 px-4 py-3 text-left font-semibold text-gray-700">
              Details
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label} className="border-b border-gray-50 last:border-0">
              <td className="px-4 py-3 font-medium text-gray-700 align-top">{label}</td>
              <td className="px-4 py-3 text-gray-600">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* 헤더 */}
      <div className="border-b border-gray-100 bg-white px-5 py-4">
        <div className="mx-auto flex max-w-2xl items-center gap-3">
          <Link
            href="/"
            className="text-sm font-semibold text-[#7C3AED]"
            aria-label="Back to home"
          >
            ← ColorLab
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-5 py-10">
        <div className="mb-8">
          <h1 className="mb-1.5 text-2xl font-black text-gray-900">Privacy Policy</h1>
          <p className="text-xs text-gray-400">Effective: {LAST_UPDATED} · Last updated: {LAST_UPDATED}</p>
        </div>

        <div className="mb-8 rounded-2xl border border-violet-100 bg-violet-50/60 p-5 text-sm leading-relaxed text-violet-800">
          ColorLab (the &ldquo;Service&rdquo;) is run by a business registered in the Republic of Korea, so Korea&apos;s
          Personal Information Protection Act applies to us. We also honor the privacy rights of people in the United
          States and other countries described in Article 7. This policy explains what we collect, why, who we share
          it with, how long we keep it, and your choices. We do not sell your personal information.
        </div>

        <Section number="1" title="Personal Information We Collect">
          <Table
            rows={[
              ['Name and email address', 'Received from PayPal when you pay, plus the first name you type on the upload screen. Used to deliver your report and answer you'],
              ['Quiz answers', 'Determining your personal color type; generating the AI report'],
              ['Face photos (1–3)', 'Analyzed and then discarded. Not stored on our servers (see Article 5)'],
              ['Payment details', 'Processed by PayPal. We receive the PayPal order and transaction IDs, the amount and the payer\'s name and email. We never see or store card or bank numbers'],
              ['Your review (optional)', 'A 1–5 rating, an optional comment, and the name you choose to show. Used to check how well the analysis works; the comment appears on our website only if you tick the box allowing it'],
              ['How you found us', 'The referring site and campaign tags in the link you clicked (for example utm_source), to learn which channels work'],
              ['Device and usage data', 'Pages viewed and basic device information, collected by our hosting provider and by the Meta Pixel (see Article 8)'],
            ]}
          />
        </Section>

        <Section number="2" title="Why We Collect Personal Information">
          <P>① To generate and provide your AI personal color report</P>
          <P>② To confirm payment and email you your report link</P>
          <P>③ To process cancellation and refund requests</P>
          <P>④ To measure which ads and posts bring visitors (Article 8)</P>
          <P>⑤ To keep transaction records that Korean law requires of a Korea-registered seller</P>
          <P>⑥ To send one email about three days after your report, asking whether the result felt right. We send it only once, and not at all if you have already rated your report</P>
        </Section>

        <Section number="3" title="Retention Period">
          <Table
            rows={[
              ['Email address · quiz answers · AI report', '1 year from your last visit (or until you ask us to delete it)'],
              ['Payment records (order ID, payment key, amount, email)', '5 years from the payment date, as Korean e-commerce law requires of us'],
              ['Face photo', 'Deleted as soon as the analysis is complete — not retained'],
              ['Review', 'Until you ask us to remove it. We take a published comment off the website when you ask'],
            ]}
          />
          <P>
            When the retention period ends, the information is destroyed without delay.
            Where the law requires it to be kept, it is stored separately for that period and then destroyed.
          </P>
        </Section>

        <Section number="4" title="Service Providers and Sharing">
          <P>We use these providers to run the Service. Each gets only what it needs for its job:</P>
          <Table
            rows={[
              ['PayPal', 'Payment processing'],
              ['Anthropic (Claude API)', 'AI analysis of your quiz answers and photos'],
              ['Supabase', 'Database for your quiz answers and report (servers in the United States)'],
              ['Vercel', 'Website hosting'],
              ['Resend', 'Sending your report email and the one follow-up email'],
              ['Meta Platforms', 'Ad measurement through the Meta Pixel (Article 8)'],
            ]}
          />
          <P>
            Apart from these providers, we share personal information only with your consent or when the law requires it.
            We do not sell your personal information.
          </P>
          <P>
            Your information is processed in the United States and the Republic of Korea, where we and our providers operate.
          </P>
        </Section>

        <Section number="5" title="How We Handle Face Photos">
          {/* 사진 정책 2026-12-16 — Anthropic 보관 기간은 privacy.anthropic.com 공개 문서 기준. 바뀌면 여기와 업로드 동의 문구를 같이 고친다 */}
          <div id="photos" className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
            <p className="mb-1 font-bold text-emerald-800">📷 ColorLab never saves your photo on our servers.</p>
            <p className="text-emerald-700">
              We only accept a photo after you check the consent box on the upload screen, and we record the time you agreed.
            </p>
          </div>
          <ul className="list-inside list-disc space-y-1 pl-1">
            <li><strong>Purpose:</strong> only to analyze your skin tone, undertone, value and chroma for your personal color report.</li>
            <li><strong>On our side:</strong> the photo is held in server memory during the analysis and discarded when it ends. It is never written to our database, file storage or logs, and nobody on our team views it.</li>
            <li><strong>On your device, before upload:</strong> your browser shrinks the photo and checks it (where your face is in the frame, brightness, uneven light, color cast). This runs entirely on your device; nothing from this check is sent to us or anyone else. You can add up to 3 photos, which are analyzed together.</li>
            <li><strong>Copy on your device:</strong> a copy of your first photo is kept in your browser&apos;s storage on that device only, so the side-by-side color comparison in your report works. It is never uploaded. You can remove it with the &quot;Remove it from this device&quot; link in your report, or by clearing your browser data.</li>
            <li><strong>Our AI provider:</strong> the photo is sent to Anthropic (Claude API) for the analysis. Under Anthropic&apos;s published API policy, inputs are deleted within 30 days, kept longer only if flagged for a usage-policy violation or required by law, and not used to train models by default.</li>
            <li><strong>What we keep:</strong> your report, which includes a short written description of what the analysis saw in your photo (for example skin lightness and undertone). You can ask us to delete your report at any time.</li>
            <li><strong>What we don&apos;t do:</strong> we don&apos;t use your photo to identify you, we don&apos;t create a face template or face geometry scan, and we don&apos;t sell or share it with anyone else.</li>
          </ul>
          <P>
            You can read Anthropic&apos;s API terms and privacy policy at
            <a
              href="https://www.anthropic.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 text-[#7C3AED] hover:underline"
            >
              anthropic.com/privacy
            </a>
            .
          </P>
        </Section>

        <Section number="6" title="How We Destroy Personal Information">
          <P>① <strong>Electronic files:</strong> permanently deleted in a way that cannot be recovered</P>
          <P>② <strong>Printed materials and records:</strong> not applicable (the Service handles digital data only)</P>
          <P>③ Information past its retention period is moved to a separate database and then destroyed immediately.</P>
        </Section>

        <Section number="7" title="Your Rights and How to Exercise Them">
          <P>You may exercise the following rights at any time:</P>
          <ul className="list-inside list-disc space-y-1 pl-1">
            <li>ask what personal information we hold about you and get a copy</li>
            <li>ask us to correct or delete it</li>
            <li>ask us to stop processing it</li>
            <li>opt out of ad measurement (Article 8)</li>
          </ul>
          <P>
            These rights apply wherever you live, including under US state privacy laws. We won&apos;t treat you
            differently for using them.
          </P>
          <P>
            To exercise these rights, email{' '}
            <a href="mailto:kumokiri@naver.com" className="text-[#7C3AED] hover:underline">
              kumokiri@naver.com
            </a>
            . We will respond within 10 business days.
          </P>
        </Section>

        <Section number="8" title="Cookies and Automatically Collected Information">
          <P>
            We use the <strong>Meta Pixel</strong>, which sets cookies and tells Meta when you view a page, start checkout
            or complete a purchase, so we can see which ads work. We don&apos;t send Meta your photos, quiz answers,
            name or email. Meta may combine this with what it already knows about you under its own privacy policy.
          </P>
          <P>
            To opt out, block third-party cookies in your browser, turn on Global Privacy Control, or change your
            ad settings in your Meta account. Your browser&apos;s own storage is also used to remember how you arrived
            (for the visit only) and to keep the on-device photo copy described in Article 5.
          </P>
        </Section>

        <Section number="9" title="Privacy Officer">
          <Table
            rows={[
              ['Name', 'Lee Hyeongjin'],
              ['Email', 'kumokiri@naver.com'],
              ['Phone', '+82 10-2060-7039'],
              ['Response time', 'Within 10 business days of receipt'],
            ]}
          />
          <P>
            You can also complain to Korea&apos;s Personal Information Protection Commission (privacy.go.kr) or to the
            privacy regulator where you live.
          </P>
        </Section>

        <Section number="10" title="Children">
          <P>
            The Service is not directed to children under 13, and we don&apos;t knowingly collect their information.
            If you believe a child under 13 has given us information, email us and we will delete it.
          </P>
        </Section>

        <Section number="11" title="Changes to This Policy">
          <P>
            This Privacy Policy may be updated due to changes in the law or the Service.
            We will announce any changes within the Service 7 days before they take effect.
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
          <Link href="/terms" className="text-[#7C3AED] hover:underline">
            Terms of Service →
          </Link>
        </div>
      </div>
    </main>
  );
}
