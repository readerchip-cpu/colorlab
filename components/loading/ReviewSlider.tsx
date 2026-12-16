'use client';

import { useState, useEffect } from 'react';
import { REVIEWS, REVIEW_LABEL } from '@/lib/data/reviews';

const VISIBLE_MS = 7000; // 리뷰 노출 시간 (실제 후기가 길어서 읽을 시간을 준다)
const FADE_MS = 500;     // 페이드 전환 시간

export default function ReviewSlider() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(true);

    const hideTimer = setTimeout(() => setVisible(false), VISIBLE_MS);
    const nextTimer = setTimeout(() => {
      setCurrentIdx((i) => (i + 1) % REVIEWS.length);
    }, VISIBLE_MS + FADE_MS);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(nextTimer);
    };
  }, [currentIdx]);

  const review = REVIEWS[currentIdx];

  return (
    <div className="w-full max-w-sm">
      <div
        style={{
          opacity: visible ? 1 : 0,
          transition: `opacity ${FADE_MS}ms ease-in-out`,
        }}
        className="rounded-3xl bg-white px-6 py-5 shadow-lg ring-1 ring-gray-100 dark:bg-gray-800 dark:ring-gray-700"
      >
        {/* 별점 */}
        <div className="mb-3 flex gap-0.5">
          {Array.from({ length: review.rating }).map((_, i) => (
            <svg
              key={i}
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="#FACC15"
              aria-hidden="true"
            >
              <path d="M7 1l1.545 3.13 3.455.502-2.5 2.436.59 3.44L7 8.885 3.91 10.508l.59-3.44L2 4.632l3.455-.502L7 1z" />
            </svg>
          ))}
        </div>

        {/* 리뷰 텍스트 */}
        <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
          &ldquo;{review.text}&rdquo;
        </p>

        {/* 작성자 */}
        <p className="mt-3 text-xs font-semibold text-gray-400 dark:text-gray-500">
          {review.name} · {REVIEW_LABEL}
        </p>
      </div>

      {/* 인디케이터 */}
      <div className="mt-3 flex justify-center gap-1.5">
        {REVIEWS.map((_, i) => (
          <div
            key={i}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === currentIdx
                ? 'w-4 bg-violet-400'
                : 'w-1.5 bg-gray-200 dark:bg-gray-700'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
