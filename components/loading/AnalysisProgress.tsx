'use client';

import { useState, useEffect } from 'react';

interface Props {
  customerName?: string;
}

const TOTAL_SECONDS = 100;

const STEPS = [
  {
    label: 'Analyzing your photo',
    detail: 'Our AI is reading your skin tone and undertone',
    icon: '📸',
    from: 0,
    to: 25,
  },
  {
    label: 'Matching your type',
    detail: 'Finding your best match among the 8 seasonal types',
    icon: '🎨',
    from: 25,
    to: 55,
  },
  {
    label: 'Finding style references',
    detail: 'Picking celebrities with a similar coloring as style references',
    icon: '✨',
    from: 55,
    to: 80,
  },
  {
    label: 'Writing your report',
    detail: 'Putting together your makeup, hair, clothing and seasonal styling guide',
    icon: '📝',
    from: 80,
    to: 100,
  },
] as const;

export function AnalysisProgress({ customerName = '' }: Props) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setElapsed((prev) => (prev >= TOTAL_SECONDS ? TOTAL_SECONDS : prev + 1));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const currentStep = STEPS.findIndex((s) => elapsed >= s.from && elapsed < s.to);
  const activeStep = currentStep === -1 ? STEPS.length - 1 : currentStep;

  const remaining = Math.max(0, TOTAL_SECONDS - elapsed);
  const remainingDisplay =
    remaining > 60
      ? `about ${Math.ceil(remaining / 60)} min`
      : remaining > 0
        ? `about ${remaining} sec`
        : 'Almost done!';

  const progressPercent = Math.min((elapsed / TOTAL_SECONDS) * 100, 100);

  return (
    <div className="mx-auto w-full max-w-md px-6 py-8">
      {/* 메인 메시지 */}
      <div className="mb-8 text-center">
        <h2 className="mb-2 text-2xl font-serif font-normal text-gray-900 sm:text-3xl">
          Your AI analysis is running
        </h2>
        <p className="mb-1 text-base text-gray-600">
          {customerName ? `Taking a close look at ${customerName}'s photo` : 'Taking a close look at your photo'}
        </p>
        <p className="text-sm font-bold text-ink">
          Time left: {remainingDisplay}
        </p>
      </div>

      {/* 진행 단계 */}
      <div className="mb-8 space-y-3">
        {STEPS.map((step, i) => {
          const isActive = i === activeStep;
          const isDone = i < activeStep;

          return (
            <div
              key={step.label}
              className={[
                'flex items-center gap-3 rounded-xl border-l-4 p-4 transition-all duration-500',
                isActive
                  ? 'scale-[1.02] border-ink bg-sand'
                  : isDone
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-300 bg-gray-50 opacity-50',
              ].join(' ')}
            >
              <span className="flex-shrink-0 text-2xl">
                {isDone ? '✓' : step.icon}
              </span>
              <div className="min-w-0 flex-1">
                <p
                  className={[
                    'mb-0.5 text-sm font-bold',
                    isActive
                      ? 'text-ink'
                      : isDone
                        ? 'text-green-700'
                        : 'text-gray-500',
                  ].join(' ')}
                >
                  {step.label}
                  {isActive && <span className="ml-2 animate-pulse">...</span>}
                </p>
                {isActive && (
                  <p className="mt-1 text-xs leading-relaxed text-gray-600">
                    {step.detail}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 진행 바 */}
      <div className="mb-6">
        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full bg-ink transition-all duration-1000"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="mt-2 text-center text-xs text-gray-500">
          {Math.round(progressPercent)}% done
        </p>
      </div>

      {/* 이탈 경고 */}
      <p className="text-center text-xs text-gray-400">
        ⚠️ Please don&apos;t close or refresh this page
      </p>
    </div>
  );
}
