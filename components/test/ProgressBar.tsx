interface Props {
  current: number; // 1-indexed
  total: number;
}

export default function ProgressBar({ current, total }: Props) {
  const percentage = Math.round((current / total) * 100);

  return (
    <div className="fixed top-0 left-0 right-0 z-20 bg-cream">
      <div className="mx-auto max-w-xl px-5 pt-4 pb-3">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="font-serif text-xl leading-none text-ink">ColorLab</span>
          <span className="text-sm tabular-nums text-fog">
            Question {current} of {total}
          </span>
        </div>
        <div className="h-[3px] w-full bg-line">
          <div
            className="h-full bg-ink transition-[width] duration-500 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}
