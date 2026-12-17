import { SectionHeader } from '@/components/report/components/SectionHeader';
import type { ReportData, Celebrity } from '@/types/report';

interface SectionProps {
  data: ReportData;
  customerName: string;
}

export function CelebritySection({ data, customerName }: SectionProps) {
  const { celebrities, customAdvice, meta } = data;
  const accent = meta.accentColor;

  return (
    <section className="py-6">
      <SectionHeader
        number="13"
        title={`Celebrities who share your coloring`}
        subtitle="Similar Tone Celebrities"
        accentColor={accent}
      />

      {celebrities && celebrities.length > 0 ? (
        <div className="mb-10 space-y-3">
          {celebrities.map((celeb, i) => (
            <CelebrityCard key={i} celebrity={celeb} />
          ))}
        </div>
      ) : (
        <div className="mb-6 rounded-lg bg-sand/60 p-6 text-center">
          <p className="text-sm text-fog">
            Celebrity matches for this type are coming soon.
          </p>
        </div>
      )}

      <div className="mb-10 text-center">
        <p className="text-xs leading-relaxed text-fog">
          These matches come from published color-analysis articles and are opinions, not facts.
          <br />
          The people named have not endorsed or worked with ColorLab.
        </p>
      </div>

      {customAdvice && (
        <>
          <SectionHeader
            number="14"
            title={`Your question, answered`}
            subtitle="Personalized Advice"
            accentColor={accent}
          />

          {customAdvice.isRelated ? (
            <div
              className="mb-10 rounded-lg border-l-4 p-5"
              style={{ backgroundColor: accent + '12', borderLeftColor: accent }}
            >
              <p className="text-base leading-relaxed text-ink">
                {customAdvice.answer}
              </p>
            </div>
          ) : (
            <div className="mb-10 rounded-lg bg-sand/60 p-5 text-center">
              <p className="text-sm text-fog">
                Sorry, we can only answer questions about color, beauty, and style.
              </p>
            </div>
          )}
        </>
      )}

      {/* 마무리 메시지 */}
      <div
        className="rounded-lg p-6 text-center"
        style={{
          backgroundColor: `${accent}12`,
          border: `1px solid ${accent}30`,
        }}
      >
        <p className="font-serif text-[1.4rem] leading-snug text-ink">
          Here's to more confident days, {customerName},
          <br />in colors that truly suit you.
        </p>
        <p className="mt-4 text-xs text-fog">— ColorLab</p>
      </div>
    </section>
  );
}

function CelebrityCard({ celebrity }: { celebrity: Celebrity }) {
  const mainColor = celebrity.signatureColors?.[0] ?? '#2A1F1A';

  return (
    <div
      className="rounded-lg border border-line border-l-4 p-4"
      style={{ borderLeftColor: mainColor }}
    >
      <div className="mb-3 flex items-start justify-between">
        <div>
          <p className="text-lg font-bold text-ink">{celebrity.name}</p>
          {celebrity.profession && (
            <p className="text-xs text-fog">{celebrity.profession}</p>
          )}
        </div>

        {celebrity.signatureColors && (
          <div className="flex flex-shrink-0 gap-1.5">
            {celebrity.signatureColors.map((color, i) => (
              <div
                key={i}
                className="h-4 w-4 rounded-full border border-cream"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        )}
      </div>

      {celebrity.similarity && (
        <p className="mb-3 text-sm leading-relaxed text-ink">
          {celebrity.similarity}
        </p>
      )}

      {celebrity.iconicLook && (
        <div className="rounded-md bg-sand/60 p-3">
          <p className="mb-1 text-xs font-semibold text-fog">Signature look</p>
          <p className="text-sm text-ink">{celebrity.iconicLook}</p>
        </div>
      )}
    </div>
  );
}
