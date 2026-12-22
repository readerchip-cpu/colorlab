// 2026-12-17 모바일 PDF(휴대폰 세로 비율, 한 장 한 주제).
// 천 사진은 lib/pdf/fabric.ts 가 팔레트 색으로 칠해 넘긴다. 주름 있는 천은 표지·장 여는 띠에만 쓰고(한 장에 하나),
// 견본은 주름 없는 평평한 천(가장자리 지그재그만) — 견본이 모이면 주름이 징그럽다는 사용자 지적.
import { Document, Page, View, Text, Image, Link, StyleSheet } from '@react-pdf/renderer';
import type { Style } from '@react-pdf/types';
import type { ReactNode } from 'react';
import type { ReportData } from '@/types/report';
import { productSkinBadge, productFinish, type CosmeticProduct } from '@/lib/data/cosmetics';
import { TYPE_EN } from '@/lib/colorData';
import type { PersonalColorType } from '@/types';
import { hairHex } from '@/lib/pdf/typeExtra';
import { fabricKey, type FabricImages } from '@/lib/pdf/fabric';

export const PAGE: [number, number] = [390, 844];
const PAD = 28;
const W = 390 - PAD * 2;
const INK = '#2A1F1A';
const FOG = '#6A5D55';
const LINE = '#E4D9CC';
const CREAM = '#F5EFE7';
const SAND = '#ECE3D8';

// 내 위치 눈금 — 왼쪽 따뜻함→오른쪽 차가움, 왼쪽 어두움→오른쪽 밝음
export const WARM_COOL = ['#C9894B', '#D6A475', '#E0BFA3', '#E3D3CC', '#C9C3D8', '#A9B5D4', '#8597C6'];
export const DEEP_LIGHT = ['#3B2E2A', '#5E4A42', '#86705F', '#AE998A', '#CDBDB0', '#E3D6CA', '#F3EBE2'];

const S = StyleSheet.create({
  page: { backgroundColor: CREAM, fontFamily: 'InstrumentSans', color: INK, paddingHorizontal: PAD, paddingTop: 70, paddingBottom: 40 },
  head: { position: 'absolute', top: 26, left: PAD, right: PAD, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  brand: { fontFamily: 'InstrumentSerif', fontSize: 14 },
  pageNo: { fontSize: 9, color: FOG },
  kicker: { fontSize: 10.5, color: FOG, marginBottom: 6 },
  title: { fontFamily: 'InstrumentSerif', fontSize: 36, lineHeight: 1.05, marginBottom: 14 },
  h2: { fontFamily: 'InstrumentSerif', fontSize: 22, lineHeight: 1.15, marginBottom: 8 },
  body: { fontSize: 12.5, lineHeight: 1.55, color: '#3B302A' },
  small: { fontSize: 9.5, color: FOG, lineHeight: 1.4 },
  label: { fontSize: 10.5, color: FOG },
  rule: { height: 0.6, backgroundColor: LINE },
  quote: { fontFamily: 'InstrumentSerif', fontSize: 23, lineHeight: 1.25 },
});

// ── 공통 조각 ──────────────────────────────────────────────
function Head() {
  return (
    <View style={S.head} fixed>
      <Text style={S.brand}>ColorLab</Text>
      <Text style={S.pageNo} render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
    </View>
  );
}

function Sheet({ children, style }: { children: ReactNode; style?: Style }) {
  return (
    <Page size={PAGE} style={[S.page, style ?? {}]}>
      <Head />
      {children}
    </Page>
  );
}

function Chip({ fabric, hex, size, rotate = 0 }: { fabric: FabricImages; hex: string; size: number; rotate?: number }) {
  const src = fabric.chip[fabricKey(hex)];
  return src
    ? <Image src={src} style={{ width: size, height: size, transform: rotate ? `rotate(${rotate}deg)` : undefined }} />
    : <View style={{ width: size, height: size, backgroundColor: hex }} />;
}

/** 장을 여는 천 띠 — 그 장의 유일한 주름 천 */
function DrapeBand({ src, hex, height }: { src?: string; hex: string; height: number }) {
  return (
    <View style={{ marginHorizontal: -PAD, marginTop: -70, marginBottom: 26, height, overflow: 'hidden' }}>
      {src ? <Image src={src} style={{ width: 390, height: 460, marginTop: -(460 - height) / 2 }} /> : <View style={{ height, backgroundColor: hex }} />}
    </View>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <View>
      {items.filter(Boolean).map((t, i) => (
        <View key={i} style={{ flexDirection: 'row', paddingVertical: 8, borderTopWidth: i ? 0.6 : 0, borderTopColor: LINE, borderTopStyle: 'solid' }}>
          <Text style={{ width: 22, fontFamily: 'InstrumentSerif', fontSize: 14, color: FOG }}>{i + 1}</Text>
          <Text style={[S.body, { flex: 1, fontSize: 12 }]}>{t}</Text>
        </View>
      ))}
    </View>
  );
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

interface Ctx { data: ReportData; name: string; date: string; sessionId: string; fabric: FabricImages; typeEn: string }

// ── 1. 표지 ─────────────────────────────────────────────
function Cover({ data, name, date, sessionId, fabric, typeEn }: Ctx) {
  return (
    <Page size={PAGE} style={[S.page, { padding: 0 }]}>
      {fabric.drape[0] ? <Image src={fabric.drape[0]} style={{ width: 390, height: 460 }} /> : <View style={{ height: 460, backgroundColor: data.palette.best[0]?.hex }} />}
      <View style={{ position: 'absolute', top: 24, left: PAD }}>
        <Text style={[S.brand, { color: '#FFFFFF' }]}>ColorLab</Text>
      </View>
      <View style={{ paddingHorizontal: PAD, paddingTop: 30 }}>
        <Text style={S.kicker}>Personal color report for {name}</Text>
        <Text style={{ fontFamily: 'InstrumentSerif', fontSize: 56, lineHeight: 1, marginBottom: 16 }}>{typeEn}</Text>
        <Text style={S.body}>{data.personalIntro.colorTypeDescription.summary}</Text>
      </View>
      <View style={{ position: 'absolute', bottom: 28, left: PAD, right: PAD, flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={S.small}>Report {sessionId.slice(0, 8).toUpperCase()}</Text>
        <Text style={S.small}>{date}</Text>
      </View>
    </Page>
  );
}

// ── 2. 인사·첫인상 ───────────────────────────────────────
function Hello({ data }: Ctx) {
  const intro = data.personalIntro;
  return (
    <Sheet>
      <Text style={S.kicker}>A note for you</Text>
      <Text style={[S.quote, { marginBottom: 22 }]}>{intro.greeting}</Text>
      <View style={[S.rule, { marginBottom: 18 }]} />
      <Text style={S.h2}>First impression</Text>
      <Text style={[S.body, { marginBottom: 22 }]}>{intro.photoImpression}</Text>
      <Text style={S.h2}>What defines your colors</Text>
      <Bullets items={intro.colorTypeDescription.characteristics} />
      {intro.colorTypeDescription.bestFor ? (
        <Text style={[S.body, { marginTop: 14, color: FOG }]}>{intro.colorTypeDescription.bestFor}</Text>
      ) : null}
    </Sheet>
  );
}

// ── 3. 내 위치 ──────────────────────────────────────────
function Scale({ fabric, hexes, pos, left, right, caption }: { fabric: FabricImages; hexes: string[]; pos: number; left: string; right: string; caption: string }) {
  const idx = Math.max(0, Math.min(6, Math.round(pos * 6)));
  return (
    <View style={{ marginBottom: 24 }}>
      <Text style={[S.h2, { marginBottom: 12 }]}>{caption}</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        {hexes.map((h, i) => <Chip key={h} fabric={fabric} hex={h} size={i === idx ? 50 : 38} />)}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 }}>
        {hexes.map((h, i) => (
          <View key={h} style={{ width: i === idx ? 50 : 38, alignItems: 'center' }}>
            {i === idx ? <Text style={{ fontSize: 9.5, fontWeight: 600 }}>You</Text> : null}
          </View>
        ))}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
        <Text style={S.small}>{left}</Text>
        <Text style={S.small}>{right}</Text>
      </View>
    </View>
  );
}

function Position({ data, fabric }: Ctx) {
  const { quadrant, fourAttributes } = data.analysis;
  const warm = quadrant.warmCool;                 // 0~100, 높을수록 따뜻함
  const deep = quadrant.lightDeep;                // 0~100, 높을수록 어두움
  const tone = warm >= 55 ? 'warm' : warm <= 45 ? 'cool' : 'neutral';
  const depth = deep <= 45 ? 'light' : deep >= 55 ? 'deep' : 'medium';
  const rows: [string, string][] = [
    ['Hue', fourAttributes.hue], ['Value', fourAttributes.value],
    ['Chroma', fourAttributes.chroma], ['Clarity', fourAttributes.clarity],
  ];
  return (
    <Sheet>
      <Text style={S.kicker}>Where you sit</Text>
      <Text style={S.title}>{cap(tone)} and {depth}</Text>
      <Text style={[S.body, { marginBottom: 26 }]}>{data.personalIntro.keyFinding}</Text>
      <Scale fabric={fabric} hexes={WARM_COOL} pos={1 - warm / 100} left="Warm" right="Cool"
        caption={tone === 'neutral' ? 'Undertone · in between' : `Undertone · ${tone === 'warm' ? warm : 100 - warm}% ${tone}`} />
      <Scale fabric={fabric} hexes={DEEP_LIGHT} pos={1 - deep / 100} left="Deep" right="Light"
        caption={`Depth · ${depth === 'deep' ? deep + '% deep' : 100 - deep + '% light'}`} />
      <View style={S.rule} />
      {rows.map(([k, v]) => (
        <View key={k} style={{ flexDirection: 'row', paddingVertical: 9, borderBottomWidth: 0.6, borderBottomColor: LINE, borderBottomStyle: 'solid' }}>
          <Text style={{ width: 70, fontSize: 10.5, color: FOG, paddingTop: 3 }}>{k}</Text>
          <Text style={{ flex: 1, fontFamily: 'InstrumentSerif', fontSize: 17, lineHeight: 1.2 }}>{v}</Text>
        </View>
      ))}
    </Sheet>
  );
}

// ── 4. 바탕·대비 ─────────────────────────────────────────
function BaseContrast({ data }: Ctx) {
  const { base, contrast, keyInsight } = data.analysis;
  const level = /high/i.test(contrast) ? 2 : /low/i.test(contrast) ? 0 : 1;
  const levels = ['Low', 'Medium', 'High'];
  const pc = data.photoCheck;
  return (
    <Sheet>
      <Text style={S.kicker}>Your skin and contrast</Text>
      <Text style={S.title}>{base}</Text>
      <Text style={[S.body, { marginBottom: 30 }]}>
        {base.includes('Yellow')
          ? 'A warm, golden undertone sits under your skin. Colors with a little yellow in them look natural on you.'
          : base.includes('Pink')
            ? 'A cool, rosy undertone sits under your skin. Colors with a little blue in them look natural on you.'
            : `Your undertone sits close to neutral, so depth and softness matter more than warm or cool. Your season leans ${warmSeason(data) ? 'warm' : 'cool'}, so start there.`}
      </Text>

      <Text style={S.h2}>{cap(contrast.replace(/\s*contrast/i, ''))} contrast</Text>
      <View style={{ flexDirection: 'row', gap: 6, marginTop: 4, marginBottom: 6 }}>
        {levels.map((l, i) => <View key={l} style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: i === level ? INK : SAND }} />)}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
        {levels.map((l) => <Text key={l} style={S.small}>{l}</Text>)}
      </View>
      <Text style={[S.body, { marginBottom: 30 }]}>
        {level === 2 ? 'Your hair, eyes and skin differ strongly. Crisp, clear pairings hold up next to your face.'
          : level === 0 ? 'Your hair, eyes and skin sit close together. Soft, blended pairings look most like you.'
            : 'A moderate gap between your hair, eyes and skin. A balanced mix of light and dark looks polished.'}
      </Text>

      {keyInsight ? (
        <View style={{ borderTopWidth: 0.6, borderTopColor: LINE, borderTopStyle: 'solid', paddingTop: 20 }}>
          <Text style={S.quote}>{keyInsight}</Text>
        </View>
      ) : null}

      {pc ? (
        <View style={{ marginTop: 'auto', backgroundColor: SAND, borderRadius: 10, padding: 14 }}>
          <Text style={{ fontSize: 11, fontWeight: 600, marginBottom: 4 }}>How sure we are · {cap(pc.confidence)}</Text>
          <Text style={S.small}>
            {pc.agreement === 'mixed'
              ? 'Your photos did not fully agree, so compare the colors next to your own face before buying anything big.'
              : pc.agreement === 'consistent'
                ? 'Your photos agreed with each other.'
                : 'Based on one photo and your quiz answers. Lighting can shift results, so try the colors in daylight.'}
          </Text>
        </View>
      ) : null}
    </Sheet>
  );
}

// ── 5. 팔레트 ────────────────────────────────────────────
function Palette({ data, fabric }: Ctx) {
  const best = data.palette.best.slice(0, 9);
  return (
    <Sheet>
      <Text style={S.kicker}>Your palette</Text>
      <Text style={S.title}>Colors to wear near your face</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 17, marginTop: 4 }}>
        {best.map((c) => (
          <View key={c.hex + c.name} style={{ width: 100, marginBottom: 16 }}>
            <Chip fabric={fabric} hex={c.hex} size={100} />
            <Text style={{ fontSize: 11, fontWeight: 600, marginTop: 6 }}>{c.name}</Text>
            <Text style={S.small}>{c.hex.toUpperCase()}</Text>
          </View>
        ))}
      </View>
    </Sheet>
  );
}

// ── 6. 조합·피할 색 ──────────────────────────────────────
function Combos({ data, fabric }: Ctx) {
  const b = data.palette.best;
  const combos = [
    { title: 'One color family', note: 'Calm and unified.', colors: b.slice(0, 3) },
    { title: 'Same lightness', note: 'Different colors, soft harmony.', colors: [b[0], b[3], b[5]].filter(Boolean) },
    { title: 'With an accent', note: `Lift it with ${data.fashion.accent.slice(0, 2).join(' or ')}.`, colors: [b[1], b[4], b[7]].filter(Boolean) },
  ];
  const worst = data.palette.worst.slice(0, 4);
  return (
    <Sheet>
      <Text style={S.kicker}>Putting colors together</Text>
      <Text style={S.title}>Three easy pairings</Text>
      {combos.map((c, i) => (
        <View key={c.title} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderTopWidth: i ? 0.6 : 0, borderTopColor: LINE, borderTopStyle: 'solid' }}>
          {/* 견본 세 장을 겹쳐 놓는다 */}
          <View style={{ width: 120, height: 64, flexDirection: 'row' }}>
            {c.colors.map((col, j) => (
              <View key={col.hex + j} style={{ marginLeft: j ? -22 : 0 }}>
                <Chip fabric={fabric} hex={col.hex} size={56} rotate={j * 90} />
              </View>
            ))}
          </View>
          <View style={{ flex: 1, paddingLeft: 12 }}>
            <Text style={{ fontFamily: 'InstrumentSerif', fontSize: 19 }}>{c.title}</Text>
            <Text style={S.small}>{c.colors.map((x) => x.name).join(' · ')}</Text>
            <Text style={[S.small, { marginTop: 2 }]}>{c.note}</Text>
          </View>
        </View>
      ))}

      {worst.length ? (
        <View style={{ marginTop: 22, backgroundColor: SAND, borderRadius: 12, padding: 16 }}>
          <Text style={[S.h2, { fontSize: 20 }]}>Hold off on</Text>
          <Text style={[S.small, { marginBottom: 12 }]}>Near your face these can make skin look dull. Fine for shoes, bags and trousers.</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            {worst.map((c) => (
              <View key={c.hex + c.name} style={{ width: 66, alignItems: 'flex-start' }}>
                <Chip fabric={fabric} hex={c.hex} size={44} />
                <Text style={{ fontSize: 9.5, marginTop: 5 }}>{c.name}</Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}
    </Sheet>
  );
}

// ── 메이크업 ─────────────────────────────────────────────
/** 피부 타입 배지 + 마무리감. 한쪽 피부용은 진한 알약, 모든 피부·민감은 테두리 알약 */
function SkinBadge({ p }: { p: CosmeticProduct }) {
  const badge = productSkinBadge(p);
  const finish = productFinish(p);
  if (!badge && !finish) return null;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 5 }}>
      {badge ? (
        <View style={{
          borderRadius: 9, paddingHorizontal: 7, paddingVertical: 2.5,
          backgroundColor: badge.strong ? INK : 'transparent',
          borderWidth: badge.strong ? 0 : 0.7, borderColor: '#CDBFAF', borderStyle: 'solid',
        }}>
          <Text style={{ fontSize: 9, fontWeight: 600, color: badge.strong ? CREAM : INK }}>{badge.label}</Text>
        </View>
      ) : null}
      {finish ? <Text style={{ fontSize: 9.5, color: FOG }}>{finish}</Text> : null}
    </View>
  );
}

function Product({ p, fabric }: { p: CosmeticProduct; fabric: FabricImages }) {
  return (
    <View wrap={false} style={{ flexDirection: 'row', paddingVertical: 12, borderTopWidth: 0.6, borderTopColor: LINE, borderTopStyle: 'solid' }}>
      <Chip fabric={fabric} hex={p.hex} size={46} />
      <View style={{ flex: 1, paddingLeft: 12 }}>
        <Text style={S.small}>{p.brand}</Text>
        <Text style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>{p.product}</Text>
        <Text style={{ fontSize: 11, color: '#3B302A', marginTop: 1 }}>{p.shade}</Text>
        <SkinBadge p={p} />
        {p.shadeRange ? <Text style={[S.small, { marginTop: 3 }]}>Shade range: {p.shadeRange}. Pick your own depth.</Text> : null}
        {p.purchaseLink ? (
          <Link src={p.purchaseLink} style={{ fontSize: 10, color: INK, marginTop: 4 }}>Shop at {p.retailer ?? 'store'}{p.retailer === 'Olive Young Global' ? ' (ships from Korea)' : ''}</Link>
        ) : null}
        {p.usLink ? (
          <Link src={p.usLink.url} style={{ fontSize: 10, color: INK, marginTop: 2 }}>Also in the US: {p.usLink.retailer}</Link>
        ) : null}
      </View>
      <Text style={{ fontFamily: 'InstrumentSerif', fontSize: 18, paddingLeft: 8 }}>${p.price.toFixed(2)}</Text>
    </View>
  );
}

function MakeupOpen({ data, fabric }: Ctx) {
  return (
    <Sheet>
      <DrapeBand src={fabric.drape[1]} hex={data.palette.best[2]?.hex ?? SAND} height={300} />
      <Text style={S.kicker}>Makeup</Text>
      <Text style={S.title}>Shades that work with your skin</Text>
      <Bullets items={(data.makeup.tips ?? []).slice(0, 4)} />
    </Sheet>
  );
}

function ProductPage({ kicker, title, groups, fabric, note }: { kicker: string; title: string; groups: [string, CosmeticProduct[]][]; fabric: FabricImages; note?: string }) {
  return (
    <Sheet>
      <Text style={S.kicker}>{kicker}</Text>
      <Text style={S.title}>{title}</Text>
      {groups.filter(([, ps]) => ps.length).map(([g, ps]) => (
        <View key={g} style={{ marginBottom: 14 }}>
          {groups.length > 1 ? <Text style={[S.h2, { fontSize: 19, marginBottom: 4 }]}>{g}</Text> : null}
          {ps.map((p) => <Product key={p.id} p={p} fabric={fabric} />)}
        </View>
      ))}
      {note ? <Text style={[S.small, { marginTop: 'auto' }]}>{note}</Text> : null}
    </Sheet>
  );
}

// ── 헤어·옷 ──────────────────────────────────────────────
function HairFashion({ data, fabric }: Ctx) {
  const { hair, fashion } = data;
  const b = data.palette.best;
  const groups: [string, string[], typeof b][] = [
    ['Main', fashion.main.slice(0, 3), b.slice(0, 3)],
    ['Supporting', fashion.sub.slice(0, 3), b.slice(3, 6)],
    ['Accent', fashion.accent.slice(0, 2), b.slice(6, 8)],
  ];
  return (
    <Sheet>
      <Text style={S.kicker}>Hair</Text>
      <Text style={[S.title, { fontSize: 30 }]}>Hair colors that suit you</Text>
      {hair.recommended.slice(0, 3).map((h, i) => (
        <View key={h.name} style={{ flexDirection: 'row', paddingVertical: 9, borderTopWidth: i ? 0.6 : 0, borderTopColor: LINE, borderTopStyle: 'solid' }}>
          <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: hairHex(h.name) }} />
          <View style={{ flex: 1, paddingLeft: 12 }}>
            <Text style={{ fontSize: 12.5, fontWeight: 600 }}>{h.name}</Text>
            <Text style={S.small}>{h.description}</Text>
          </View>
        </View>
      ))}
      {hair.avoid?.length ? <Text style={[S.small, { marginTop: 4 }]}>Skip: {hair.avoid.map((a) => a.name).join(', ')}</Text> : null}

      <View style={[S.rule, { marginVertical: 22 }]} />
      <Text style={S.kicker}>Clothes</Text>
      <Text style={[S.title, { fontSize: 30 }]}>Build your wardrobe</Text>
      {groups.map(([g, names, cols]) => (
        <View key={g} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
          <View style={{ width: 92, flexDirection: 'row' }}>
            {cols.map((c, j) => <View key={c.hex + j} style={{ marginLeft: j ? -12 : 0 }}><Chip fabric={fabric} hex={c.hex} size={34} /></View>)}
          </View>
          <View style={{ flex: 1 }}>
            <Text style={S.label}>{g}</Text>
            <Text style={{ fontSize: 12, fontWeight: 600 }}>{names.join(' · ')}</Text>
          </View>
        </View>
      ))}
      {fashion.tips?.[0] ? <Text style={[S.body, { marginTop: 6, fontSize: 12 }]}>{fashion.tips[0]}</Text> : null}
    </Sheet>
  );
}

// ── 계절 ────────────────────────────────────────────────
function Seasons({ data, fabric }: Ctx) {
  const ss = data.seasonalStyling;
  const list: [string, typeof ss.spring][] = [['Spring', ss.spring], ['Summer', ss.summer], ['Autumn', ss.fall], ['Winter', ss.winter]];
  return (
    <Sheet>
      <Text style={S.kicker}>Through the year</Text>
      <Text style={S.title}>Four seasonal outfits</Text>
      {list.map(([season, look], i) => look ? (
        <View key={season} wrap={false} style={{ paddingVertical: 12, borderTopWidth: i ? 0.6 : 0, borderTopColor: LINE, borderTopStyle: 'solid' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <Text style={{ fontFamily: 'InstrumentSerif', fontSize: 20 }}>{season} · {look.title}</Text>
            <View style={{ flexDirection: 'row', gap: 4 }}>
              {(look.colors ?? []).slice(0, 3).map((c) => <Chip key={c.hex} fabric={fabric} hex={c.hex} size={18} />)}
            </View>
          </View>
          <Text style={[S.body, { fontSize: 11.5 }]}>{look.description}</Text>
        </View>
      ) : null)}
    </Sheet>
  );
}

// 웜/쿨 판단은 시즌 기준 — Neutral Base 를 쿨 문장으로 보내던 문제(2026-12-22 시뮬레이션에서 발견)
function warmSeason(data: ReportData): boolean {
  const t = data.meta.typeNameKr ?? '';
  if (/^(봄|가을)/.test(t)) return true;
  if (/^(여름|겨울)/.test(t)) return false;
  return data.analysis.base.includes('Yellow');
}

// ── 연예인·마무리 ────────────────────────────────────────
function Closing({ data, name }: Ctx) {
  const { celebrities, customAdvice, fashion, hair, palette } = data;
  const guide = [
    `Start each outfit with your main colors: ${fashion.main.slice(0, 2).join(', ')}.`,
    `Layer in ${fashion.sub.slice(0, 2).join(', ')} for combinations that feel effortless.`,
    fashion.accent[0] ? `Try ${fashion.accent[0]} on accessories or a bag.` : '',
    warmSeason(data) ? 'Gold and brass jewelry suits your coloring best.' : 'Silver and white-gold jewelry suits your coloring best.',
    hair.recommended[0]?.name ? `Top hair color pick: ${hair.recommended[0].name}.` : '',
  ];
  const sig = palette.best.slice(0, 3).map((c) => c.hex);
  return (
    <>
      {celebrities?.length ? (
        <Sheet>
          <Text style={S.kicker}>People who share your coloring</Text>
          <Text style={S.title}>For inspiration</Text>
          {celebrities.slice(0, 4).map((c, i) => (
            <View key={c.name} wrap={false} style={{ paddingVertical: 12, borderTopWidth: i ? 0.6 : 0, borderTopColor: LINE, borderTopStyle: 'solid' }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <Text style={{ fontFamily: 'InstrumentSerif', fontSize: 21 }}>{c.name}</Text>
                <View style={{ flexDirection: 'row', gap: 3 }}>
                  {(c.signatureColors ?? sig).slice(0, 3).map((h, j) => <View key={h + j} style={{ width: 9, height: 9, borderRadius: 4.5, backgroundColor: h }} />)}
                </View>
              </View>
              {c.similarity ? <Text style={[S.body, { fontSize: 11.5 }]}>{c.similarity}</Text> : null}
              {c.iconicLook ? <Text style={[S.small, { marginTop: 3 }]}>Signature look · {c.iconicLook}</Text> : null}
            </View>
          ))}
          <Text style={[S.small, { marginTop: 'auto' }]}>These matches come from published color-analysis articles and are opinions, not facts. The people named have not endorsed or worked with ColorLab.</Text>
        </Sheet>
      ) : null}
      <Sheet>
        {customAdvice?.isRelated ? (
          <View style={{ marginBottom: 26 }}>
            <Text style={S.kicker}>Your question</Text>
            <Text style={[S.quote, { marginBottom: 10 }]}>Our answer</Text>
            <Text style={S.body}>{customAdvice.answer}</Text>
          </View>
        ) : null}
        <Text style={S.kicker}>To keep in mind</Text>
        <Text style={S.title}>Your style guide, {name}</Text>
        <Bullets items={guide} />
        <View style={{ marginTop: 'auto' }}>
          <View style={[S.rule, { marginBottom: 10 }]} />
          <Text style={S.small}>Generated by AI. A style guide, not a professional or medical assessment. Product prices are the store's regular price when we last checked and may change. We don't earn a commission on any link. © 2026 ColorLab · colorlab.ai.kr</Text>
        </View>
      </Sheet>
    </>
  );
}

/** 칠해야 할 색: 표지·장 여는 띠(주름 천)와 견본(평평한 천) */
export function fabricColors(data: ReportData): { drapes: string[]; chips: string[] } {
  const b = data.palette.best;
  const m = data.makeup;
  const products = [...m.lipstick, ...m.foundation, ...m.eyeshadow, ...m.blusher].map((p) => p.hex);
  const ss = data.seasonalStyling;
  const seasonal = [ss.spring, ss.summer, ss.fall, ss.winter].flatMap((l) => (l?.colors ?? []).slice(0, 3).map((c) => c.hex));
  return {
    drapes: [b[0]?.hex ?? '#C9C3D8', b[2]?.hex ?? b[1]?.hex ?? '#C9C3D8'],
    chips: [...b.map((c) => c.hex), ...data.palette.worst.map((c) => c.hex), ...WARM_COOL, ...DEEP_LIGHT, ...products, ...seasonal],
  };
}

export default function MobileReport({ data, sessionId, date, fabric }: { data: ReportData; sessionId: string; date: string; fabric: FabricImages }) {
  const name = data.meta.customerName?.trim() || 'you';
  const typeEn = TYPE_EN[data.meta.typeNameKr as PersonalColorType] ?? data.meta.typeName;
  const c: Ctx = { data, name, date, sessionId, fabric, typeEn };
  const m = data.makeup;
  const buyNote = "Tap a shop link to open the store page and pick the exact shade listed. Prices are the store's regular price when we last checked. We don't earn a commission on these links.";
  return (
    <Document title={`ColorLab personal color report for ${name} · ${typeEn}`} author="ColorLab">
      <Cover {...c} />
      <Hello {...c} />
      <Position {...c} />
      <BaseContrast {...c} />
      <Palette {...c} />
      <Combos {...c} />
      <MakeupOpen {...c} />
      <ProductPage kicker="Lips" title="Lip colors for you" groups={[['Lips', m.lipstick]]} fabric={fabric} note={buyNote} />
      <ProductPage kicker="Cheeks and eyes" title="Blush and eyeshadow" groups={[['Blush', m.blusher], ['Eyeshadow', m.eyeshadow]]} fabric={fabric} />
      <ProductPage kicker="Base" title="Foundation and cushion" groups={[['Base', m.foundation]]} fabric={fabric}
        note="The dark labels show which skin a product is made for, as the brand describes it. The shade shown is an undertone example: match the depth to your own skin, ideally in daylight." />
      <HairFashion {...c} />
      <Seasons {...c} />
      <Closing {...c} />
    </Document>
  );
}
