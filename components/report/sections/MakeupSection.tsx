'use client';

import { SectionHeader } from '@/components/report/components/SectionHeader';
import type { ReportData } from '@/types/report';
import { productSkinBadge, productFinish, type CosmeticProduct } from '@/lib/data/cosmetics';

interface SectionProps {
  data: ReportData;
  customerName: string;
}

export function MakeupSection({ data, customerName }: SectionProps) {
  const { makeup, meta } = data;
  const accent = meta.accentColor;

  return (
    <section className="py-6">
      <MakeupCategory
        number="06"
        title="Lip picks"
        subtitle="Lip Color"
        items={makeup.lipstick}
        accent={accent}
      />

      <div className="mt-10">
        <MakeupCategory
          number="07"
          title="Foundation picks"
          subtitle="Foundation"
          items={makeup.foundation}
          accent={accent}
        />
      </div>

      <div className="mt-10">
        <MakeupCategory
          number="08"
          title="Eyeshadow picks"
          subtitle="Eyeshadow"
          items={makeup.eyeshadow}
          accent={accent}
        />
      </div>

      <div className="mt-10">
        <MakeupCategory
          number="09"
          title="Blush picks"
          subtitle="Blush"
          items={makeup.blusher}
          accent={accent}
        />
      </div>

      {makeup.tips && makeup.tips.length > 0 && (
        <div
          className="mt-10 rounded-lg border-l-4 p-5"
          style={{ backgroundColor: accent + '10', borderLeftColor: accent }}
        >
          <p className="mb-4 text-xs font-semibold" style={{ color: accent }}>
            Makeup tips for {customerName}
          </p>
          <ul className="space-y-2">
            {makeup.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1 flex-shrink-0" style={{ color: accent }}>▸</span>
                <span className="text-sm leading-relaxed text-ink">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-6 text-center">
        <p className="text-xs leading-relaxed text-fog">
          Shop links go to regular store pages. We don&apos;t earn a commission.
          <br />
          Prices were checked when we built this list and may change.
        </p>
      </div>
    </section>
  );
}

function MakeupCategory({
  number,
  title,
  subtitle,
  items,
  accent,
}: {
  number: string;
  title: string;
  subtitle: string;
  items: CosmeticProduct[];
  accent: string;
}) {
  if (!items || items.length === 0) return null;

  return (
    <>
      <SectionHeader number={number} title={title} subtitle={subtitle} accentColor={accent} />
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 rounded-lg border border-line p-4"
          >
            <div
              className="h-14 w-14 flex-shrink-0 rounded-full"
              style={{ backgroundColor: item.hex }}
            />
            <div className="min-w-0 flex-1">
              <p className="font-bold text-ink">
                {item.brand} {item.product}
              </p>
              <p className="text-sm text-fog">{item.shade}</p>
              {(productSkinBadge(item) || productFinish(item)) && (
                <p className="mt-1 flex items-center gap-2 text-xs">
                  {productSkinBadge(item) && (
                    <span className={`rounded-full px-2 py-0.5 font-medium ${productSkinBadge(item)!.strong ? 'bg-ink text-cream' : 'border border-edge text-ink'}`}>
                      {productSkinBadge(item)!.label}
                    </span>
                  )}
                  {productFinish(item) && <span className="text-fog">{productFinish(item)}</span>}
                </p>
              )}
              {item.shadeRange && (
                <p className="text-xs text-fog">Shade range: {item.shadeRange}. Pick the depth that matches your skin.</p>
              )}
              <p className="text-xs text-fog">
                ${item.price.toFixed(2)}{item.retailer ? ` · ${item.retailer}` : ''}
                {item.retailer === 'Olive Young Global' ? ' (ships from Korea)' : ''}
              </p>
              {item.usLink && (
                <p className="text-xs text-fog">
                  Also in the US:{' '}
                  <a href={item.usLink.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">
                    {item.usLink.retailer}
                  </a>
                </p>
              )}
            </div>
            {item.purchaseLink && (
              <a
                href={item.purchaseLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 rounded-full border border-edge px-4 py-1.5 text-xs font-medium text-ink transition hover:border-ink"
              >
                Shop
              </a>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
