'use client';

import { useEffect } from 'react';
import Link from 'next/link';

interface Props {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: Props) {
  useEffect(() => {
    // 에러 모니터링 서비스 연동 시 여기에 추가 (e.g. Sentry)
    console.error('[Global Error]', error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-5 text-center text-ink">
      <h1 className="mb-2 font-serif text-[2.2rem] leading-tight">
        Something went wrong
      </h1>
      <p className="mb-8 text-[15px] leading-relaxed text-fog">
        Please try again in a moment.
        <br />
        If it keeps happening, email us at{' '}
        <a
          href="mailto:kumokiri@naver.com"
          className="text-ink underline underline-offset-4"
        >
          kumokiri@naver.com
        </a>
        .
      </p>

      {process.env.NODE_ENV === 'development' && (
        <p className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-left font-mono text-xs text-red-600">
          {error.message}
          {error.digest && <span className="block mt-1 text-red-400">digest: {error.digest}</span>}
        </p>
      )}

      <div className="flex gap-3">
        <button
          onClick={reset}
          className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-ink/90"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-edge px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-fog"
        >
          Home
        </Link>
      </div>
    </main>
  );
}
