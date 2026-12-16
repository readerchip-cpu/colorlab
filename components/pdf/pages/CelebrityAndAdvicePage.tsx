'use client';

import { Page, View, Text } from '@react-pdf/renderer';
import { S, Footer, PageHeader, SectionHead } from '@/components/pdf/pdfShared';
import { CelebrityCard } from '@/components/pdf/CelebrityCard';
import type { ReportData } from '@/types/report';
import { TYPE_EN } from '@/lib/colorData';
import type { PersonalColorType } from '@/types';

interface Props {
  data: ReportData;
  accent: string;
  customerName: string;
}

export default function CelebrityAndAdvicePage({ data, accent, customerName }: Props) {
  const { celebrities, customAdvice, palette, fashion, hair } = data;
  const name = customerName || 'you';
  const typeEn = TYPE_EN[data.meta.typeNameKr as PersonalColorType] ?? data.meta.typeName;
  const sigColors = palette.best.slice(0, 3).map((c) => c.hex);
  const showAdvice = customAdvice?.isRelated === true;
  const hasCelebs = celebrities && celebrities.length > 0;

  return (
    <Page size="A4" style={S.page}>
      <View wrap={false} style={{ flex: 1 }}>
        <PageHeader label="Celebrities & Your Question" page={6} />

        <SectionHead num="12" title={`Celebrities who share your coloring`} accent={accent} />

        {hasCelebs ? (
          <View style={{ flexDirection: 'column', gap: 0, marginBottom: 6 }}>
            {celebrities!.map((celeb) => (
              <CelebrityCard
                key={celeb.name}
                name={celeb.name}
                profession={celeb.profession ?? ''}
                similarity={celeb.similarity ?? ''}
                iconicLook={celeb.iconicLook ?? ''}
                signatureColors={celeb.signatureColors ?? sigColors}
              />
            ))}
          </View>
        ) : (
          <View style={{
            backgroundColor: accent + '0A', borderRadius: 8,
            borderLeftWidth: 4, borderLeftColor: accent, borderLeftStyle: 'solid',
            padding: 14, marginBottom: 8,
          }}>
            <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1, color: accent, marginBottom: 8, fontFamily: 'Pretendard' }}>
              {typeEn} — typical celebrities
            </Text>
            <Text style={{ fontSize: 9.5, color: '#444', lineHeight: 1.7, fontFamily: 'Pretendard' }}>
              {typeEn} has a {data.analysis.base} with {data.analysis.fourAttributes.value} value and {data.analysis.fourAttributes.chroma} chroma.
              People with this coloring often lean on {fashion.main.slice(0, 2).join(', ')} shades to bring out their natural tones.
            </Text>
            <View style={{ height: 0.5, backgroundColor: accent + '30', marginVertical: 10 }} />
            <Text style={{ fontSize: 8.5, color: '#666', lineHeight: 1.6, fontFamily: 'Pretendard' }}>
              Main colors: {fashion.main.join(', ')}
            </Text>
            <Text style={{ fontSize: 8.5, color: '#666', lineHeight: 1.6, fontFamily: 'Pretendard' }}>
              Supporting colors: {fashion.sub.join(', ')}
            </Text>
            <Text style={{ fontSize: 8.5, color: '#666', lineHeight: 1.6, fontFamily: 'Pretendard' }}>
              Accent colors: {fashion.accent.join(', ')}
            </Text>
          </View>
        )}

        <View style={S.sectionDivider} />

        {showAdvice ? (
          <>
            <SectionHead num="13" title={`Your question, answered`} accent={accent} />
            <View style={S.adviceBox}>
              <Text style={S.adviceLabel}>AI-generated advice</Text>
              <Text style={S.adviceText}>{customAdvice!.answer}</Text>
            </View>
          </>
        ) : (
          <View style={{
            backgroundColor: accent + '08', borderRadius: 10, padding: 14,
            borderLeftWidth: 4, borderLeftColor: accent, borderLeftStyle: 'solid',
          }}>
            <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1, color: accent, marginBottom: 9, fontFamily: 'Pretendard' }}>
              ColorLab styling guide for {name}
            </Text>
            {[
              fashion.tips?.[0] ?? `Build easy, natural outfits around ${fashion.main.slice(0, 2).join(', ')}.`,
              `Start each outfit with your main colors: ${fashion.main.slice(0, 2).join(', ')}.`,
              `Layer in ${fashion.sub.slice(0, 2).join(', ')} for combinations that feel effortless.`,
              `Try your accent color ${fashion.accent[0] ?? ''} on accessories or a bag.`,
              data.analysis.base.includes('Yellow')
                ? 'Gold and brass jewelry suits your skin tone best.'
                : 'Silver and white-gold jewelry brings out your cool skin tone.',
              hair.recommended[0]?.name
                ? `Top hair color pick: ${hair.recommended[0].name}.`
                : '',
            ].filter(Boolean).map((tip, i) => (
              <View key={i} style={{ flexDirection: 'row', gap: 8, marginBottom: 7 }}>
                <View style={{ width: 17, height: 17, borderRadius: 8.5, backgroundColor: accent, alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Text style={{ fontSize: 8, fontWeight: 700, color: '#fff', fontFamily: 'Pretendard' }}>{i + 1}</Text>
                </View>
                <Text style={{ flex: 1, fontSize: 9.5, color: '#444', lineHeight: 1.6, fontFamily: 'Pretendard' }}>{tip}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={{ marginTop: 10, padding: 7, alignItems: 'center', borderTopWidth: 1, borderTopColor: '#E5E5E5', borderTopStyle: 'solid' }}>
          <Text style={{ fontSize: 7, color: '#888', textAlign: 'center', lineHeight: 1.4 }}>
            Celebrity matches are an opinion based on publicly available images. They are not endorsed by or affiliated with the people named.
          </Text>
        </View>
      </View>

      {/* Final footer with copyright */}
      <View style={[S.footer, { flexDirection: 'column', alignItems: 'flex-start' }]}>
        <View style={{ borderTopWidth: 0.5, borderTopColor: '#DDD8CC', borderTopStyle: 'solid', width: '100%', paddingTop: 5 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={S.footerText}>ColorLab  ·  Generated by AI. A style guide, not a professional or medical assessment.</Text>
            <Text style={[S.footerPage, { color: accent }]}>6 / 6</Text>
          </View>
          <Text style={[S.footerText, { marginTop: 2 }]}>Powered by COLORLAB AI  ·  © 2026 ColorLab</Text>
        </View>
      </View>
    </Page>
  );
}
