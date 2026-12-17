import { SectionHeader } from '@/components/report/components/SectionHeader';
import { QuadrantChart } from '@/components/report/components/QuadrantChart';
import type { ReportData } from '@/types/report';

interface SectionProps {
  data: ReportData;
  customerName: string;
}

export function ImpressionSection({ data, customerName }: SectionProps) {
  const { personalIntro, analysis, meta } = data;
  const accent = meta.accentColor;

  return (
    <section className="py-6">
      <SectionHeader
        number="01"
        title={`First impression — ${customerName}`}
        subtitle="First Impression"
        accentColor={accent}
      />

      {/* 첫인상 텍스트 */}
      <div
        className="mb-4 rounded-lg border-l-4 p-5"
        style={{ backgroundColor: accent + '12', borderLeftColor: accent }}
      >
        <p className="text-base leading-relaxed text-ink">
          {personalIntro.photoImpression}
        </p>
      </div>

      {/* Key Finding */}
      <div className="mb-10 rounded-lg bg-sand/60 p-5">
        <p className="mb-2 text-xs font-semibold" style={{ color: accent }}>
          Key finding
        </p>
        <p className="font-serif text-[1.45rem] leading-snug text-ink">
          {personalIntro.keyFinding}
        </p>
      </div>

      {/* 정밀 분석 */}
      <SectionHeader
        number="02"
        title="In-depth analysis"
        subtitle="Precision Analysis"
        accentColor={accent}
      />

      {/* 4분면 차트 */}
      <div className="mb-4 rounded-lg border border-line p-4">
        <QuadrantChart
          warmCool={analysis.quadrant.warmCool}
          lightDeep={analysis.quadrant.lightDeep}
          accentColor={accent}
        />
      </div>

      {/* 4속성 카드 — 모바일 2x2 / 데스크탑 4x1 */}
      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <AttributeCard label="HUE" korean="Color family" value={analysis.fourAttributes.hue} accent={accent} />
        <AttributeCard label="VALUE" korean="Lightness" value={analysis.fourAttributes.value} accent={accent} />
        <AttributeCard label="CHROMA" korean="Saturation" value={analysis.fourAttributes.chroma} accent={accent} />
        <AttributeCard label="CLARITY" korean="Clearness" value={analysis.fourAttributes.clarity} accent={accent} />
      </div>

      {/* 베이스 톤 + 컨트라스트 */}
      <div className="mb-6 grid grid-cols-2 gap-3">
        <InfoCard label="BASE TONE" labelKo="Undertone" value={analysis.base} accent={accent} />
        <InfoCard label="CONTRAST" labelKo="Light–dark contrast" value={analysis.contrast} accent={accent} />
      </div>

      {/* 핵심 인사이트 */}
      {analysis.keyInsight && (
        <div
          className="rounded-lg border-l-4 p-5"
          style={{ backgroundColor: accent + '12', borderLeftColor: accent }}
        >
          <p className="mb-3 text-xs font-semibold" style={{ color: accent }}>
            Key insight for {customerName}
          </p>
          <p className="text-base leading-relaxed text-ink">
            {analysis.keyInsight}
          </p>
        </div>
      )}
    </section>
  );
}

function AttributeCard({
  label,
  korean,
  value,
  accent,
}: {
  label: string;
  korean: string;
  value: string;
  accent: string;
}) {
  return (
    <div
      className="rounded-lg border border-line border-l-4 p-3"
      style={{ borderLeftColor: accent }}
    >
      <p className="mb-2 text-xs font-semibold text-fog" data-label={label}>{korean}</p>
      <p className="text-sm font-bold leading-tight text-ink sm:text-base">
        {value}
      </p>
    </div>
  );
}

function InfoCard({
  label,
  labelKo,
  value,
  accent,
}: {
  label: string;
  labelKo: string;
  value: string;
  accent: string;
}) {
  return (
    <div
      className="rounded-lg border border-line border-l-4 p-4"
      style={{ borderLeftColor: accent }}
    >
      <p className="mb-3 text-xs font-semibold text-fog" data-label={label}>{labelKo}</p>
      <p className="text-lg font-bold text-ink sm:text-xl">{value}</p>
    </div>
  );
}
