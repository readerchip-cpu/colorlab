import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page not found | ColorLab',
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-5 text-center text-ink">
      <p className="mb-2 font-serif text-xl text-fog">404</p>
      <h1 className="mb-3 font-serif text-[2.4rem] leading-tight">
        Page not found
      </h1>
      <p className="mb-8 text-[15px] leading-relaxed text-fog">
        The link may have expired or the address may be wrong.
        <br />
        For your result, please use the link we sent to your email.
      </p>
      <Link
        href="/"
        className="rounded-full bg-ink px-8 py-3.5 text-[15px] font-medium text-cream transition-colors hover:bg-ink/90"
      >
        Back to ColorLab
      </Link>
    </main>
  );
}
