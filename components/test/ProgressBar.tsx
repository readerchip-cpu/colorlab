interface Props {
  current: number; // 1-indexed
  total: number;
}

export default function ProgressBar({ current, total }: Props) {
  const percentage = Math.round((current / total) * 100);

  return (
    <div className="fixed top-0 left-0 right-0 z-20 bg-white dark:bg-black">
      <div className="mx-auto max-w-xl px-5 pt-4 pb-3">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="text-base font-semibold tracking-tight text-black dark:text-white">ColorLab</span>
          <span className="text-sm tabular-nums text-fog dark:text-neutral-400">
            Question {current} of {total}
          </span>
        </div>
        <div className="h-[3px] w-full bg-line dark:bg-neutral-800">
          <div
            className="h-full bg-black transition-[width] duration-500 ease-out dark:bg-white"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}
