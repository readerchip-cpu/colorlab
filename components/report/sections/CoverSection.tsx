import { ColorChip } from '@/components/report/components/ColorChip';
import type { ReportData } from '@/types/report';
import { TYPE_DISPLAY } from '@/lib/colorData';
import type { PersonalColorType } from '@/types';

interface CoverSectionProps {
  data: ReportData;
  customerName: string;
}

export function CoverSection({ data, customerName }: CoverSectionProps) {
  const { meta, palette, personalIntro } = data;
  const accent = meta.accentColor;

  return (
    <section className="py-10 text-center">
      {/* 상단 레이블 */}
      <p className="mb-4 font-serif text-lg italic text-fog">Your personal color report</p>

      {/* 이름 + 타이틀 */}
      <h1 className="font-serif text-[2.6rem] leading-[1.05] text-ink sm:text-5xl">
        {customerName}&apos;s colors
      </h1>

      {/* 타입 강조 */}
      <div className="my-8">
        <p className="mb-1 text-sm text-fog">{meta.typeName}</p>
        <p
          className="font-serif text-[2.4rem] leading-tight sm:text-5xl"
          style={{ color: accent }}
        >
          {TYPE_DISPLAY[meta.typeNameKr as PersonalColorType] ?? meta.typeName}
        </p>
        <p className="mt-2 text-sm text-fog">{meta.toneStrength}</p>
      </div>

      {/* 대표 컬러 3개 */}
      <div className="my-8 flex justify-center gap-5">
        {palette.best.slice(0, 3).map((color) => (
          <ColorChip key={color.hex} hex={color.hex} name={color.name} size="lg" />
        ))}
      </div>

      {/* 구분선 */}
      <div className="mx-auto my-8 h-px w-16" style={{ backgroundColor: accent + '50' }} />

      {/* 인사말 */}
      <div className="mx-auto max-w-md">
        <p className="mb-5 text-base leading-relaxed text-ink">
          {personalIntro.greeting}
        </p>

        <div className="mx-auto my-6 h-px w-10" style={{ backgroundColor: accent }} />

        {/* 타입 요약 */}
        <p className="mb-4 text-base font-semibold text-ink">
          {personalIntro.colorTypeDescription.summary}
        </p>

        {/* 3가지 특징 */}
        <ul className="mx-auto mb-5 max-w-xs space-y-2.5 text-left">
          {personalIntro.colorTypeDescription.characteristics.map((char, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-fog">
              <span className="mt-0.5 flex-shrink-0" style={{ color: accent }}>•</span>
              <span>{char}</span>
            </li>
          ))}
        </ul>

        {/* bestFor */}
        <p className="text-sm italic" style={{ color: accent }}>
          {personalIntro.colorTypeDescription.bestFor}
        </p>
      </div>
    </section>
  );
}
