import { SectionHeader } from '@/components/report/components/SectionHeader';
import type { ReportData } from '@/types/report';

interface SectionProps {
  data: ReportData;
  customerName: string;
}

export function PaletteSection({ data, customerName }: SectionProps) {
  const { palette, meta } = data;
  const accent = meta.accentColor;

  return (
    <section className="py-6">
      {/* Best Colors */}
      <SectionHeader
        number="03"
        title={`Colors that suit ${customerName}`}
        subtitle="Best Colors"
        accentColor={accent}
      />

      <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {palette.best.map((color) => (
          <div key={color.hex} className="text-center">
            <div
              className="mb-2 aspect-square rounded-lg"
              style={{ backgroundColor: color.hex }}
            />
            <p className="text-sm font-bold text-ink">{color.name}</p>
            <p className="font-mono text-xs text-fog">{color.hex}</p>
          </div>
        ))}
      </div>

      {/* Colors to Avoid */}
      <SectionHeader
        number="04"
        title="Colors to avoid"
        subtitle="Colors to Avoid"
        accentColor={accent}
      />

      <div className="mb-10 rounded-lg border-l-4 border-red-400 bg-red-50 p-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {palette.worst.map((color) => (
            <div key={color.hex} className="text-center">
              <div
                className="mb-2 aspect-square rounded-lg border-2 border-dashed border-edge opacity-60"
                style={{ backgroundColor: color.hex }}
              />
              <p className="text-sm font-bold text-ink">{color.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Styling Notes */}
      {palette.stylingNotes && palette.stylingNotes.length > 0 && (
        <>
          <SectionHeader
            number="05"
            title="Styling guide"
            subtitle="Styling Notes"
            accentColor={accent}
          />
          <div
            className="rounded-lg border-l-4 p-5"
            style={{ backgroundColor: accent + '10', borderLeftColor: accent }}
          >
            <ul className="space-y-3">
              {palette.stylingNotes.map((note, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1 flex-shrink-0" style={{ color: accent }}>▸</span>
                  <span className="text-sm leading-relaxed text-ink">{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </section>
  );
}
