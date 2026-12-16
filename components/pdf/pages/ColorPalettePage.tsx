'use client';

import { Page, View, Text } from '@react-pdf/renderer';
import { S, Footer, PageHeader } from '@/components/pdf/pdfShared';
import type { ReportData } from '@/types/report';

function getMood(colorName: string): string {
  // 색 이름은 AI 가 영어로 준다(영어판). 앞에서부터 처음 맞는 단어로 분위기를 정한다
  const n = colorName.toLowerCase();
  const has = (...words: string[]) => words.some((w) => n.includes(w));
  if (has('pink')) return 'Sweet';
  if (has('coral', 'salmon')) return 'Radiant';
  if (has('orange')) return 'Lively';
  if (has('yellow', 'lemon', 'butter')) return 'Bright';
  if (has('mint', 'green')) return 'Fresh';
  if (has('blue', 'sky', 'powder')) return 'Cool';
  if (has('lavender', 'lilac', 'purple', 'violet')) return 'Dreamy';
  if (has('mauve', 'rose')) return 'Romantic';
  if (has('turquoise', 'teal')) return 'Vivid';
  if (has('gray', 'grey', 'charcoal', 'slate')) return 'Polished';
  if (has('burgundy', 'red', 'brick')) return 'Bold';
  if (has('gold', 'champagne', 'camel')) return 'Elegant';
  if (has('white', 'ivory', 'cream', 'milk')) return 'Clean';
  if (has('beige', 'brown', 'taupe')) return 'Warm';
  if (has('black')) return 'Striking';
  return 'Charming';
}

interface Props {
  data: ReportData;
  accent: string;
  customerName: string;
}

export default function ColorPalettePage({ data, accent, customerName }: Props) {
  const { palette, fashion, analysis } = data;
  const bestColors = palette.best;
  const worstColors = palette.worst;
  const name = customerName || 'you';

  const mainLabel = fashion.main.slice(0, 2).join(' / ');
  const accentLabel = fashion.accent.slice(0, 2).join(', ');

  const combinations = [
    {
      type: 'Monotone', typeEn: 'MONO TONE',
      description: 'One color family for a calm, unified look',
      colors: bestColors.slice(0, 3),
    },
    {
      type: 'Tone on tone', typeEn: 'TONE ON TONE',
      description: 'Different colors at the same lightness for soft harmony',
      colors: [bestColors[0], bestColors[3], bestColors[5]].filter(Boolean),
    },
    {
      type: 'Accent', typeEn: 'ACCENT COLOR',
      description: `Add life to an outfit with ${accentLabel}`,
      colors: [bestColors[1], bestColors[4], bestColors[7]].filter(Boolean),
    },
  ];

  const stylingNotes = [
    ...(fashion.tips ?? []).slice(0, 2),
    ...(palette.stylingNotes ?? []).slice(0, 3),
    analysis.base.includes('Yellow')
      ? 'Gold jewelry blends in more naturally than silver.'
      : 'Silver jewelry adds a cool, polished touch.',
  ].filter(Boolean);

  return (
    <Page size="A4" style={S.page}>
      <View wrap={false} style={{ flex: 1 }}>
        <PageHeader label="Color Palette" page={3} />

        {/* 03. Best Colors */}
        <View style={[S.sectionBlock, { borderLeftWidth: 3, borderLeftColor: accent, borderLeftStyle: 'solid', paddingLeft: 10, marginBottom: 8 }]}>
          <Text style={S.sectionNum}>03</Text>
          <Text style={S.sectionTitle}>Colors that suit {name}</Text>
          <Text style={{ fontSize: 9, color: '#AAA', marginTop: 2, fontFamily: 'Pretendard' }}>Best Colors · {mainLabel}</Text>
        </View>

        {/* Best Colors Grid 4×2 */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 5, marginBottom: 7 }}>
          {bestColors.map(({ hex, name: cName }, i) => (
            <View key={hex} style={{
              width: '23%', alignItems: 'center',
              backgroundColor: '#FAFAFA', borderRadius: 8, padding: 7,
            }}>
              <View style={{
                width: 48, height: 48, borderRadius: 24,
                backgroundColor: hex,
                borderWidth: 0.5, borderColor: '#E0DCCC', borderStyle: 'solid',
                marginBottom: 5,
              }} />
              <Text style={{ fontSize: 9, fontWeight: 700, color: '#2A2A2A', textAlign: 'center', marginBottom: 2, fontFamily: 'Pretendard' }}>{cName}</Text>
              <Text style={{ fontSize: 6.5, color: '#BBB', textAlign: 'center', marginBottom: 4, fontFamily: 'Pretendard' }}>{hex}</Text>
              <View style={{ flexDirection: 'row', gap: 2, marginBottom: 4 }}>
                {[1, 2, 3, 4, 5].map(s => (
                  <View key={s} style={{ width: 5, height: 5, borderRadius: 2.5, backgroundColor: s <= (i < 4 ? 5 : 4) ? accent : '#E0DCCC' }} />
                ))}
              </View>
              <View style={{ backgroundColor: accent + '18', borderRadius: 10, paddingHorizontal: 6, paddingVertical: 2 }}>
                <Text style={{ fontSize: 6.5, color: accent, fontFamily: 'Pretendard', textAlign: 'center' }}>{getMood(cName)}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={S.sectionDivider} />

        {/* 04. Colors to avoid */}
        <View style={{
          backgroundColor: '#FFF5F5', borderRadius: 8,
          borderLeftWidth: 4, borderLeftColor: '#FF3B30', borderLeftStyle: 'solid',
          padding: 9, marginBottom: 8,
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 7 }}>
            <View style={{ width: 15, height: 15, borderRadius: 7.5, backgroundColor: '#FF3B30', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 8, fontWeight: 700, color: '#fff', lineHeight: 1 }}>!</Text>
            </View>
            <Text style={{ fontSize: 10.5, fontWeight: 700, color: '#FF3B30', fontFamily: 'Pretendard' }}>04. Colors to avoid</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {worstColors.map(({ hex, name: cName }) => (
              <View key={hex} style={{ flex: 1, alignItems: 'center', backgroundColor: '#fff', padding: 8, borderRadius: 6 }}>
                <View style={{
                  width: 36, height: 36, borderRadius: 18,
                  backgroundColor: hex, opacity: 0.4,
                  borderWidth: 2, borderColor: '#999', borderStyle: 'dashed',
                  marginBottom: 5,
                }} />
                <Text style={{ fontSize: 8, fontWeight: 700, color: '#2A2A2A', textAlign: 'center', marginBottom: 1, fontFamily: 'Pretendard' }}>{cName}</Text>
                <Text style={{ fontSize: 6.5, color: '#888', textAlign: 'center', lineHeight: 1.4, fontFamily: 'Pretendard' }}>Can make skin look dull</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={S.sectionDivider} />

        {/* 05. 컬러 조합 가이드 */}
        <View style={{ marginBottom: 8 }}>
          <View style={{ marginBottom: 7 }}>
            <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1, color: '#AAA', fontFamily: 'Pretendard' }}>05. COLOR COMBINATION GUIDE</Text>
            <Text style={{ fontSize: 11, fontWeight: 700, color: '#2A2A2A', marginTop: 2, fontFamily: 'Pretendard' }}>Color combinations for {name}</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {combinations.map(({ type, typeEn, description, colors }) => (
              <View key={type} style={{
                flex: 1, backgroundColor: '#FAFAFA', borderRadius: 8, padding: 9,
                borderLeftWidth: 3, borderLeftColor: accent, borderLeftStyle: 'solid',
              }}>
                <Text style={{ fontSize: 6, fontWeight: 700, letterSpacing: 0.5, color: accent, marginBottom: 2, fontFamily: 'Pretendard' }}>{typeEn}</Text>
                <Text style={{ fontSize: 9, fontWeight: 700, color: '#2A2A2A', marginBottom: 5, fontFamily: 'Pretendard' }}>{type}</Text>
                <View style={{ flexDirection: 'row', gap: 5, marginBottom: 6 }}>
                  {colors.map(c => (
                    <View key={c.hex} style={{ alignItems: 'center' }}>
                      <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: c.hex, borderWidth: 0.5, borderColor: '#DDD', borderStyle: 'solid', marginBottom: 3 }} />
                      <Text style={{ fontSize: 5.5, color: '#888', textAlign: 'center', maxWidth: 28, fontFamily: 'Pretendard' }}>{c.name}</Text>
                    </View>
                  ))}
                </View>
                <Text style={{ fontSize: 7.5, color: '#555', lineHeight: 1.5, fontFamily: 'Pretendard' }}>{description}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 06. 스타일링 노트 */}
        <View style={{
          backgroundColor: accent + '08',
          borderRadius: 8,
          borderLeftWidth: 4, borderLeftColor: accent, borderLeftStyle: 'solid',
          padding: 10,
        }}>
          <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1, color: accent, marginBottom: 7, fontFamily: 'Pretendard' }}>
            06. Styling notes for {name}
          </Text>
          {stylingNotes.map((note, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: 7, marginBottom: 4 }}>
              <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: accent, marginTop: 3, flexShrink: 0 }} />
              <Text style={{ flex: 1, fontSize: 9, color: '#444', lineHeight: 1.6, fontFamily: 'Pretendard' }}>{note}</Text>
            </View>
          ))}
        </View>
      </View>

      <Footer page={3} accent={accent} />
    </Page>
  );
}
