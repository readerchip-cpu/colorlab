interface ProductCardProps {
  brand: string;
  name: string;
  shade?: string;
  price?: number;
  colorHex?: string;
  accentColor?: string;
}

export function ProductCard({ brand, name, shade, price, colorHex, accentColor = '#2A1F1A' }: ProductCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-md border border-line bg-cream p-3">
      {colorHex && (
        <div
          className="h-10 w-10 flex-shrink-0 rounded-full ring-1 ring-ink/10"
          style={{ backgroundColor: colorHex }}
        />
      )}
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold  text-fog">{brand}</p>
        <p className="truncate text-sm font-bold text-ink">{name}</p>
        {shade && (
          <p className="text-xs" style={{ color: accentColor }}>{shade}</p>
        )}
      </div>
      {price && (
        <p className="flex-shrink-0 text-sm font-bold text-ink">
          ${price.toFixed(2)}
        </p>
      )}
    </div>
  );
}
