'use client';

import { cn } from '@/lib/utils/cn';
import type { Question } from '@/types';

interface Props {
  question: Question;
  selectedValue?: string | string[];
  onSelect: (value: string) => void;
}

const CATEGORY_EN: Record<string, string> = {
  피부: 'Skin',
  눈: 'Eyes',
  머리: 'Hair',
  스타일링: 'Style',
  고민: 'Concerns',
};


function TextOptions({
  options,
  selectedValue,
  onSelect,
}: {
  options: Question['options'];
  selectedValue?: string;
  onSelect: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      {options.map((opt) => {
        const active = opt.value === selectedValue;
        return (
          <button
            key={opt.value}
            onClick={() => onSelect(opt.value)}
            className={cn(
              'w-full rounded-lg border-2 px-5 py-4 text-left text-[17px] transition-colors duration-150',
              active
                ? 'border-black bg-neutral-100 text-black dark:border-white dark:bg-neutral-900 dark:text-white'
                : 'border-line bg-white text-black hover:border-neutral-400 dark:border-neutral-800 dark:bg-black dark:text-white dark:hover:border-neutral-600',
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

function MultiSelectOptions({
  options,
  selectedValues,
  onToggle,
}: {
  options: Question['options'];
  selectedValues: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      {options.map((opt) => {
        const active = selectedValues.includes(opt.value);
        return (
          <button
            key={opt.value}
            onClick={() => onToggle(opt.value)}
            className={cn(
              'flex w-full items-center gap-3 rounded-lg border-2 px-5 py-4 text-left text-[17px] transition-colors duration-150',
              active
                ? 'border-black bg-neutral-100 text-black dark:border-white dark:bg-neutral-900 dark:text-white'
                : 'border-line bg-white text-black hover:border-neutral-400 dark:border-neutral-800 dark:bg-black dark:text-white dark:hover:border-neutral-600',
            )}
          >
            <span
              className={cn(
                'flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md border-2 transition-colors',
                active
                  ? 'border-black bg-black dark:border-white dark:bg-white'
                  : 'border-neutral-400 bg-white dark:border-neutral-600 dark:bg-black',
              )}
            >
              {active && (
                <svg width="12" height="9" viewBox="0 0 12 9" fill="none" aria-hidden="true">
                  <path
                    d="M1 4.5L4.5 8L11 1"
                    stroke="currentColor" className="text-white dark:text-black"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </span>
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export default function QuestionCard({ question, selectedValue, onSelect }: Props) {
  const isMulti = question.multiSelect;
  const selectedArr = Array.isArray(selectedValue) ? selectedValue : [];
  const selectedStr = typeof selectedValue === 'string' ? selectedValue : undefined;

  return (
    <div className={cn('mx-auto max-w-xl px-5 pt-28', isMulti ? 'pb-52' : 'pb-28')}>
      <p className="mb-3 text-sm text-fog dark:text-neutral-400">
        {CATEGORY_EN[question.category] ?? question.category}
      </p>

      <h2
        className={cn(
          'text-[1.75rem] font-bold leading-tight tracking-[-0.01em] text-black dark:text-white',
          isMulti ? 'mb-2' : 'mb-8',
        )}
      >
        {question.question}
      </h2>

      {isMulti && (
        <p className="mb-6 text-[15px] text-fog dark:text-neutral-400">Pick all that apply.</p>
      )}

      {isMulti ? (
        <MultiSelectOptions
          options={question.options}
          selectedValues={selectedArr}
          onToggle={onSelect}
        />
      ) : (
        <TextOptions
          options={question.options}
          selectedValue={selectedStr}
          onSelect={onSelect}
        />
      )}
    </div>
  );
}
