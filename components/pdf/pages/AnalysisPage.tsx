'use client';

import { Page, View, Text } from '@react-pdf/renderer';
import { S, Footer, PageHeader, SectionHead } from '@/components/pdf/pdfShared';
import { QuadrantChart } from '@/components/pdf/QuadrantChart';
import type { ReportData } from '@/types/report';
import { TYPE_EN } from '@/lib/colorData';
import type { PersonalColorType } from '@/types';

interface Props {
  data: ReportData;
  accent: string;
  customerName: string;
}

export default function AnalysisPage({ data, accent, customerName }: Props) {
  const { analysis, personalIntro } = data;
  const { fourAttributes, quadrant, base, contrast, keyInsight } = analysis;
  const name = customerName || 'you';

  const contrastLevel = contrast.includes('High') ? 3 : contrast.includes('Medium') ? 2 : 1;
  const contrastLabel = contrastLevel === 3 ? 'High' : contrastLevel === 2 ? 'Medium' : 'Low';
  const contrastDesc = contrastLevel === 1
    ? 'Pairing similar lightness levels looks most natural'
    : contrastLevel === 2
    ? 'A moderate light–dark mix gives a polished look'
    : 'Strong light–dark contrast suits crisp, bold styling';
  const baseToneDesc = base.includes('Yellow')
    ? 'Warm skin tone with a yellow undertone'
    : 'Cool skin tone with a pink undertone';

  const attrCards = [
    { key: 'HUE',     label: 'Hue', val: fourAttributes.hue },
    { key: 'VALUE',   label: 'Value', val: fourAttributes.value },
    { key: 'CHROMA',  label: 'Chroma', val: fourAttributes.chroma },
    { key: 'CLARITY', label: 'Clarity', val: fourAttributes.clarity },
  ];

  return (
    <Page size="A4" style={S.page}>
      <View wrap={false} style={{ flex: 1 }}>
        <PageHeader label="Type Analysis" page={2} />

        {/* 01. 첫인상 + 차트 */}
        <View style={{ flexDirection: 'row', gap: 14, marginBottom: 10 }}>
          <View style={{ flex: 1 }}>
            <SectionHead num="01" title={`First impression — ${name}`} accent={accent} />
            <Text style={[S.body, { marginBottom: 7 }]}>
              {personalIntro.photoImpression || `${TYPE_EN[data.meta.typeNameKr as PersonalColorType] ?? data.meta.typeName} with a ${base}: ${fourAttributes.value} value and ${fourAttributes.chroma} chroma.`}
            </Text>
            {personalIntro.keyFinding ? (
              <View style={S.keyFindingBox}>
                <Text style={S.keyFindingLabel}>KEY FINDING</Text>
                <Text style={S.keyFindingText}>{personalIntro.keyFinding}</Text>
              </View>
            ) : null}
          </View>
          <View style={{ alignItems: 'center', paddingTop: 6 }}>
            <QuadrantChart warmCool={quadrant.warmCool} lightDeep={quadrant.lightDeep} size={160} />
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, marginTop: 7 }}>
              <View style={{ width: 7, height: 7, borderRadius: 3.5, backgroundColor: '#FF3B30' }} />
              <Text style={{ fontSize: 9, fontWeight: 700, letterSpacing: 1.2, color: '#FF3B30', fontFamily: 'Pretendard' }}>YOUR POSITION</Text>
            </View>
            <Text style={{ fontSize: 8, color: '#666', textAlign: 'center', marginTop: 3, fontFamily: 'Pretendard' }}>
              Warm {quadrant.warmCool}% · Light {100 - quadrant.lightDeep}%
            </Text>
          </View>
        </View>

        <View style={S.sectionDivider} />

        {/* 02. 정밀 분석 */}
        <SectionHead num="02" title="In-depth analysis" accent={accent} />

        {/* 색의 4속성 카드 */}
        <View style={{
          backgroundColor: '#FAFAFA', borderRadius: 7, marginBottom: 8,
          borderLeftWidth: 4, borderLeftColor: accent, borderLeftStyle: 'solid',
          padding: 12,
        }}>
          <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1, color: accent, marginBottom: 8, fontFamily: 'Pretendard' }}>
            The Four Color Attributes
          </Text>
          <View style={{ flexDirection: 'row' }}>
            {attrCards.map(({ key, label, val }, i) => (
              <View key={key} style={{
                flex: 1, paddingHorizontal: 10,
                borderLeftWidth: i > 0 ? 0.5 : 0,
                borderLeftColor: '#E0DCCC', borderLeftStyle: 'solid',
              }}>
                <Text style={{ fontSize: 7.5, fontWeight: 700, letterSpacing: 1.5, color: accent, fontFamily: 'Pretendard' }}>{key}</Text>
                <Text style={{ fontSize: 8.5, color: '#666', marginTop: 2, marginBottom: 5, fontFamily: 'Pretendard' }}>{label}</Text>
                <View style={{ height: 1, width: '60%', backgroundColor: accent + '4D', marginBottom: 6 }} />
                <Text style={{ fontSize: 13, fontWeight: 700, color: '#2A2A2A', lineHeight: 1.3, fontFamily: 'Pretendard' }}>{val}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 베이스 + 컨트라스트 카드 */}
        <View style={{
          backgroundColor: '#FAFAFA', borderRadius: 7, marginBottom: 8,
          borderLeftWidth: 4, borderLeftColor: accent, borderLeftStyle: 'solid',
          flexDirection: 'row',
        }}>
          <View style={{ flex: 1, padding: 12, borderRightWidth: 0.5, borderRightColor: '#E0DCCC', borderRightStyle: 'solid' }}>
            <Text style={{ fontSize: 7.5, fontWeight: 700, letterSpacing: 1.5, color: accent, fontFamily: 'Pretendard' }}>BASE TONE</Text>
            <Text style={{ fontSize: 8.5, color: '#666', marginTop: 2, marginBottom: 5, fontFamily: 'Pretendard' }}>Undertone</Text>
            <View style={{ height: 1, width: '60%', backgroundColor: accent + '4D', marginBottom: 6 }} />
            <Text style={{ fontSize: 15, fontWeight: 700, color: '#2A2A2A', lineHeight: 1.2, fontFamily: 'Pretendard' }}>{base}</Text>
            <Text style={{ fontSize: 8, color: '#666', marginTop: 5, lineHeight: 1.5, fontFamily: 'Pretendard' }}>{baseToneDesc}</Text>
          </View>
          <View style={{ flex: 1, padding: 12 }}>
            <Text style={{ fontSize: 7.5, fontWeight: 700, letterSpacing: 1.5, color: accent, fontFamily: 'Pretendard' }}>CONTRAST</Text>
            <Text style={{ fontSize: 8.5, color: '#666', marginTop: 2, marginBottom: 5, fontFamily: 'Pretendard' }}>Contrast</Text>
            <View style={{ height: 1, width: '60%', backgroundColor: accent + '4D', marginBottom: 6 }} />
            <Text style={{ fontSize: 15, fontWeight: 700, color: '#2A2A2A', lineHeight: 1.2, fontFamily: 'Pretendard' }}>{contrastLabel} Contrast</Text>
            <View style={{ flexDirection: 'row', gap: 4, marginTop: 7, marginBottom: 3 }}>
              {[1, 2, 3].map((lv) => (
                <View key={lv} style={{ flex: 1, height: 5, borderRadius: 2.5, backgroundColor: lv === contrastLevel ? accent : (lv < contrastLevel ? accent + '50' : '#E0DCCC') }} />
              ))}
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 }}>
              {['Low', 'Mid', 'High'].map((lbl, i) => (
                <Text key={lbl} style={{ fontSize: 6, fontFamily: 'Pretendard', color: (i + 1) === contrastLevel ? accent : '#BBB', fontWeight: (i + 1) === contrastLevel ? 700 : 400 }}>{lbl}</Text>
              ))}
            </View>
            <Text style={{ fontSize: 8, color: '#666', lineHeight: 1.4, fontFamily: 'Pretendard' }}>{contrastDesc}</Text>
          </View>
        </View>

        {/* KEY INSIGHT */}
        {keyInsight ? (
          <View style={{
            backgroundColor: accent + '0A',
            borderRadius: 7,
            borderLeftWidth: 4, borderLeftColor: accent, borderLeftStyle: 'solid',
            padding: 10, marginBottom: 8,
          }}>
            <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1, color: accent, marginBottom: 5, fontFamily: 'Pretendard' }}>
              Key insight for {name}
            </Text>
            <Text style={{ fontSize: 9, color: '#444', lineHeight: 1.65, fontFamily: 'Pretendard' }}>
              {keyInsight}
            </Text>
          </View>
        ) : null}
      </View>

      <Footer page={2} accent={accent} />
    </Page>
  );
}
