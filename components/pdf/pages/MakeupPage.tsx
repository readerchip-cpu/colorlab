'use client';

import { Page, View, Text } from '@react-pdf/renderer';
import { S, Footer, PageHeader, SectionHead } from '@/components/pdf/pdfShared';
import { ProductRecommendation } from '@/components/pdf/ProductRecommendation';
import { IconLabel } from '@/components/pdf/IconLabel';
import type { ReportData } from '@/types/report';

interface Props {
  data: ReportData;
  accent: string;
  customerName: string;
}

export default function MakeupPage({ data, accent, customerName }: Props) {
  const { makeup } = data;
  const name = customerName || 'you';
  const tips = makeup.tips ?? [];

  return (
    <Page size="A4" style={S.page}>
      <View wrap={false} style={{ flex: 1 }}>
        <PageHeader label="Makeup Picks" page={4} />

        {/* 06. 립스틱 */}
        <SectionHead num="06" title={`Lip colors for ${name}`} accent={accent} />
        <View style={{ marginBottom: 4 }}>
          {makeup.lipstick && makeup.lipstick.length > 0 ? (
            makeup.lipstick.map((p, i) => (
              <ProductRecommendation key={p.id ?? i} product={p} accentColor={accent} />
            ))
          ) : (
            <Text style={{ fontSize: 8, color: '#7A6D64', padding: 8, fontFamily: 'Pretendard' }}>Product picks for this type are coming soon.</Text>
          )}
        </View>

        <View style={S.sectionDivider} />

        {/* 07. 베이스: 파운데이션 + 아이섀도우 */}
        <Text style={{ fontSize: 9, fontWeight: 700, color: '#2A1F1A', marginBottom: 6, letterSpacing: 0.3 }}>07. Base makeup</Text>
        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 4 }}>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 7.5, fontWeight: 700, color: '#7A6D64', marginBottom: 5, letterSpacing: 0.5 }}>Foundation</Text>
            {makeup.foundation && makeup.foundation.length > 0 ? (
              makeup.foundation.map((p, i) => (
                <ProductRecommendation key={p.id ?? i} product={p} accentColor={accent} />
              ))
            ) : (
              <Text style={{ fontSize: 8, color: '#7A6D64', padding: 8, fontFamily: 'Pretendard' }}>Coming soon</Text>
            )}
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 7.5, fontWeight: 700, color: '#7A6D64', marginBottom: 5, letterSpacing: 0.5 }}>Eyeshadow</Text>
            {makeup.eyeshadow && makeup.eyeshadow.length > 0 ? (
              makeup.eyeshadow.map((p, i) => (
                <ProductRecommendation key={p.id ?? i} product={p} accentColor={accent} />
              ))
            ) : (
              <Text style={{ fontSize: 8, color: '#7A6D64', padding: 8, fontFamily: 'Pretendard' }}>Coming soon</Text>
            )}
          </View>
        </View>

        <View style={S.sectionDivider} />

        {/* 08. Color accents: 블러셔 + 팁 */}
        <Text style={{ fontSize: 9, fontWeight: 700, color: '#2A1F1A', marginBottom: 6, letterSpacing: 0.3 }}>08. Color accents</Text>
        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 6 }}>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 7.5, fontWeight: 700, color: '#7A6D64', marginBottom: 5, letterSpacing: 0.5 }}>Blush</Text>
            {makeup.blusher && makeup.blusher.length > 0 ? (
              makeup.blusher.map((p, i) => (
                <ProductRecommendation key={p.id ?? i} product={p} accentColor={accent} />
              ))
            ) : (
              <Text style={{ fontSize: 8, color: '#7A6D64', padding: 8, fontFamily: 'Pretendard' }}>Coming soon</Text>
            )}
          </View>
          <View style={{ flex: 1.3, backgroundColor: '#F5EFE7', borderRadius: 6, padding: 10, borderLeftWidth: 3, borderLeftColor: accent, borderLeftStyle: 'solid' }}>
            <Text style={{ fontSize: 8, fontWeight: 700, color: accent, marginBottom: 6 }}>Makeup tips</Text>
            {tips.slice(0, 4).map((tip, i) => (
              <View key={i} style={{ flexDirection: 'row', gap: 5, marginBottom: 4 }}>
                <Text style={{ fontSize: 8, color: accent, marginTop: 1 }}>-</Text>
                <Text style={{ flex: 1, fontSize: 8, color: '#3B302A', lineHeight: 1.5 }}>{tip}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 구매처 */}
        <View style={{ backgroundColor: '#ECE3D8', borderRadius: 6, padding: 9, marginBottom: 6 }}>
          <View style={{ marginBottom: 4 }}>
            <IconLabel icon="shop" label="Where to buy" fontSize={8} />
          </View>
          <Text style={{ fontSize: 8.5, color: '#4F433C', lineHeight: 1.6 }}>
            Tap a product's shop link to open the store page. When ordering, pick the exact shade listed here. Prices are the store's regular price when we last checked and may change. We don't earn a commission on these links.
          </Text>
        </View>

        <View style={{ borderTopWidth: 0.5, borderTopColor: '#E4D9CC', borderTopStyle: 'solid', paddingTop: 5 }}>
          <Text style={{ fontSize: 7, color: '#8E8178', lineHeight: 1.5 }}>
            Product picks are a general guide; swatch in person when you can. Prices are approximate and product details may change.
          </Text>
        </View>
      </View>

      <Footer page={4} accent={accent} />
    </Page>
  );
}
