'use client';

import { View, Text, Link } from '@react-pdf/renderer';
import type { CosmeticProduct } from '@/lib/data/cosmetics';

// DB 가격은 USD(판매처 정가)
function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

function getUsage(price: number): string {
  if (price <= 15) return 'Everyday';
  if (price <= 35) return 'Statement';
  return 'Special occasion';
}

const USAGE_COLOR: Record<string, string> = {
  'Everyday':         '#4CAF80',
  'Statement':        '#7C3AED',
  'Special occasion': '#E87040',
};

interface ProductRecommendationProps {
  product: CosmeticProduct;
  accentColor?: string;
}

export function ProductRecommendation({ product, accentColor = '#7C3AED' }: ProductRecommendationProps) {
  const usage = getUsage(product.price);
  const usageColor = USAGE_COLOR[usage] ?? accentColor;

  return (
    <View style={{
      flexDirection: 'row', gap: 10, alignItems: 'center',
      backgroundColor: '#FDFCF9', borderRadius: 6, padding: 9,
      borderWidth: 0.5, borderColor: '#E8E4DC', borderStyle: 'solid',
      marginBottom: 5,
    }}>
      {/* Color chip — 40×40 */}
      <View style={{
        width: 40, height: 40, borderRadius: 20,
        backgroundColor: product.hex,
        borderWidth: 0.5, borderColor: '#DDD8CC', borderStyle: 'solid',
        flexShrink: 0,
      }} />

      {/* Product info */}
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 8, color: '#BBB', letterSpacing: 0.5, marginBottom: 1 }}>
          {product.brand}
        </Text>
        <Text style={{ fontSize: 11, fontWeight: 700, color: '#2A2A2A', marginBottom: 2 }}>
          {product.product}
        </Text>
        <Text style={{ fontSize: 9, color: '#777' }}>{product.shade}</Text>
        {product.shadeRange && (
          <Text style={{ fontSize: 7.5, color: '#999', marginTop: 1 }}>Range: {product.shadeRange}. Match your own depth.</Text>
        )}
        {product.purchaseLink && (
          <Link src={product.purchaseLink} style={{ fontSize: 7.5, color: accentColor, marginTop: 2, textDecoration: 'none' }}>
            Shop at {product.retailer ?? 'store'} →
          </Link>
        )}
      </View>

      {/* Price + tag badge */}
      <View style={{ alignItems: 'flex-end', gap: 4, flexShrink: 0 }}>
        <Text style={{ fontSize: 9.5, fontWeight: 700, color: accentColor }}>
          {formatPrice(product.price)}
        </Text>
        <View style={{
          backgroundColor: usageColor + '18', borderRadius: 3,
          paddingHorizontal: 5, paddingVertical: 2,
        }}>
          <Text style={{ fontSize: 7, fontWeight: 700, color: usageColor }}>
            {usage}
          </Text>
        </View>
      </View>
    </View>
  );
}
