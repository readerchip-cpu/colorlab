'use client';

import { useEffect, useState } from 'react';

interface ReviewFormProps {
  sessionId: string;
}

// 리포트 하단 후기. 별점만으로도 저장되고, 글과 게시 동의는 선택.
// 메일 링크(?rate=N#review)로 들어오면 별점을 미리 골라 둔다.
export default function ReviewForm({ sessionId }: ReviewFormProps) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [consent, setConsent] = useState(false);
  const [source, setSource] = useState<'report' | 'email'>('report');
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const r = Number(q.get('rate'));
    if (r >= 1 && r <= 5) setRating(r);
    if (q.get('from') === 'email') setSource('email');
  }, []);

  const submit = async () => {
    if (!rating) return;
    setState('sending');
    try {
      const res = await fetch('/api/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, rating, comment, displayName, publishConsent: consent, source }),
      });
      setState(res.ok ? 'done' : 'error');
    } catch {
      setState('error');
    }
  };

  if (state === 'done') {
    return (
      <section id="review" className="border-t border-line py-10 text-center">
        <p className="font-serif text-[1.45rem] text-ink">Thank you.</p>
        <p className="mt-2 text-sm text-fog">Your answer helps us check how well the analysis works.</p>
      </section>
    );
  }

  return (
    <section id="review" className="border-t border-line py-10">
      <h2 className="font-serif text-[1.6rem] leading-tight text-ink">Did your result feel right?</h2>
      <p className="mt-2 text-sm text-fog">Rate it from 1 (not at all) to 5 (spot on). It takes a few seconds.</p>

      <div className="mt-5 flex gap-2" role="radiogroup" aria-label="Rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={rating === n}
            onClick={() => setRating(n)}
            className={`h-12 w-12 rounded-full border text-base font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink ${
              n <= rating ? 'border-ink bg-ink text-cream' : 'border-line bg-transparent text-ink hover:border-ink'
            }`}
          >
            {n}
          </button>
        ))}
      </div>

      {rating > 0 && (
        <div className="mt-6 space-y-4">
          <label className="block">
            <span className="text-sm text-ink">Anything to add? (optional)</span>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              maxLength={500}
              rows={3}
              placeholder="What matched, what didn't, or how the colors worked once you tried them."
              className="mt-2 w-full rounded-md border border-line bg-transparent px-4 py-3 text-base outline-none focus:border-ink"
            />
          </label>

          {comment.trim() && (
            <>
              <label className="flex items-start gap-3 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-ink"
                />
                <span>ColorLab may show this comment on its website, with the name below (or anonymously).</span>
              </label>
              {consent && (
                <label className="block">
                  <span className="text-sm text-ink">Name to show (optional, e.g. &ldquo;Emma K.&rdquo;)</span>
                  <input
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    maxLength={40}
                    className="mt-2 w-full rounded-md border border-line bg-transparent px-4 py-3 text-base outline-none focus:border-ink"
                  />
                </label>
              )}
            </>
          )}

          <button
            type="button"
            onClick={submit}
            disabled={state === 'sending'}
            className="w-full rounded-md bg-ink py-3.5 text-sm font-semibold text-cream disabled:opacity-50"
          >
            {state === 'sending' ? 'Sending…' : 'Send'}
          </button>
          {state === 'error' && <p className="text-sm text-red-700">Couldn&apos;t save it. Please try again.</p>}
        </div>
      )}
    </section>
  );
}
