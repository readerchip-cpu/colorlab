import type { ColorSwatch } from '@/lib/colorData';

interface Props {
  palette: [ColorSwatch, ColorSwatch, ColorSwatch];
  blurHex?: boolean;
}

// 2026-12-17 개편: 동그라미 대신 화면 끝까지 이어지는 천 띠
export default function ColorPalette({ palette, blurHex = false }: Props) {
  return (
    <section className="mx-auto max-w-xl py-2">
      <div className="flex h-40">
        {palette.map((swatch) => (
          <div key={swatch.hex} className="fabric flex-1" style={{ backgroundColor: swatch.hex }} />
        ))}
      </div>
      <div className="flex">
        {palette.map((swatch) => (
          <div key={swatch.hex} className="flex-1 px-3 pt-2">
            <p className="text-sm font-semibold text-black dark:text-white">{swatch.name}</p>
            <p
              className="font-mono text-xs text-fog dark:text-neutral-400"
              style={blurHex ? { filter: 'blur(3px)', userSelect: 'none' } : undefined}
            >
              {swatch.hex}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
