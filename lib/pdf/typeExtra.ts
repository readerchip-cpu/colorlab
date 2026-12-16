import type { PersonalColorType } from '@/types';

export interface ColorItem { hex: string; name: string }
export interface TypeExtra {
  bestColors: ColorItem[];
  worstColors: ColorItem[];
  makeup: { lip: ColorItem[]; foundation: ColorItem[]; eyeshadow: ColorItem[]; blush: ColorItem[] };
  hair: { recommended: Array<{ name: string; desc: string }>; avoid: string };
  fashion: { main: string; sub: string; accent: string; tip: string };
  attributes: { hue: string; value: string; chroma: string; clarity: string; base: string; contrast: string };
  seasonal: { spring: string; summer: string; autumn: string; winter: string };
}

export const TYPE_EN: Record<PersonalColorType, string> = {
  '봄 라이트':    'Light Spring',   '봄 브라이트':  'Bright Spring',
  '여름 라이트':  'Light Summer',   '여름 뮤트':    'Muted Summer',
  '가을 뮤트':    'Muted Autumn',   '가을 딥':      'Deep Autumn',
  '겨울 브라이트': 'Bright Winter', '겨울 딥':      'Deep Winter',
};

export const CHART_POS: Record<PersonalColorType, [number, number]> = {
  '봄 라이트':    [0.45,  0.70], '봄 브라이트':  [0.65,  0.35],
  '여름 라이트':  [-0.35, 0.68], '여름 뮤트':    [-0.50, 0.20],
  '가을 뮤트':    [0.42, -0.28], '가을 딥':      [0.68, -0.65],
  '겨울 브라이트': [-0.48, 0.18], '겨울 딥':      [-0.65,-0.58],
};

// 한국어 이름(기존 데이터)과 영어 이름(영어판 AI 출력) 둘 다 맞춘다
export function hairHex(name: string): string {
  const n = name.toLowerCase();
  const has = (...keys: string[]) => keys.some((k) => n.includes(k));
  if (has('블루블랙', '블루 블랙', 'blue black', 'blue-black')) return '#1A1A2E';
  if (has('블랙', '검정', 'black', 'jet')) return '#252525';
  if (has('플래티넘', '실버', 'platinum', 'silver')) return '#C8C0BC';
  if (has('에스프레소', 'espresso')) return '#3C1810';
  if (has('버건디', 'burgundy')) return '#800020';
  if (has('올리브', 'olive')) return '#4A4818';
  if (has('골든', '골드', 'golden', 'gold')) return '#C89010';
  if (has('카라멜', '카퍼', 'caramel', 'copper')) return '#C87A3C';
  if (has('오렌지', 'orange')) return '#D4600A';
  if (has('애쉬 그레이', '그레이 브라운', 'ash gray', 'ash grey', 'gray brown', 'grey brown')) return '#8A8880';
  if (has('애쉬', 'ash')) return '#7A7468';
  if (has('다크', '초코', '딥', 'dark', 'choco', 'deep')) return '#3C2010';
  if (has('라이트', '밝', 'light')) return '#A87840';
  return '#6B4423';
}

export const SEASON_TEXT_META = [
  { key: 'spring' as const, color: '#E89B8C', label: 'SPRING', labelKo: 'Spring' },
  { key: 'summer' as const, color: '#6FA8DC', label: 'SUMMER', labelKo: 'Summer' },
  { key: 'autumn' as const, color: '#C68642', label: 'AUTUMN', labelKo: 'Autumn' },
  { key: 'winter' as const, color: '#4A5568', label: 'WINTER', labelKo: 'Winter' },
];

export const TYPE_EXTRA: Record<PersonalColorType, TypeExtra> = {
  '봄 라이트': {
    bestColors: [
      { hex: '#FFB6C1', name: 'Baby Pink' }, { hex: '#FFDAB9', name: 'Peach Beige' },
      { hex: '#FFF0F0', name: 'Milky White' }, { hex: '#FFE4B5', name: 'Butter Yellow' },
      { hex: '#B0E0E6', name: 'Powder Blue' }, { hex: '#98D8C8', name: 'Mint Green' },
      { hex: '#F4A7B9', name: 'Coral Pink' },  { hex: '#FFECD2', name: 'Champagne Beige' },
    ],
    worstColors: [
      { hex: '#1A1A2E', name: 'Navy Black' }, { hex: '#8B0000', name: 'Dark Red' },
      { hex: '#4B0082', name: 'Dark Purple' },  { hex: '#2F4F4F', name: 'Dark Slate' },
    ],
    makeup: {
      lip: [{ hex: '#F4A7B9', name: 'Coral Pink' }, { hex: '#FFB6C1', name: 'Light Pink' }, { hex: '#FF8C69', name: 'Salmon Orange' }],
      foundation: [{ hex: '#FDEBD0', name: 'Light Peach N10' }, { hex: '#FAD5A5', name: 'Warm Ivory N20' }],
      eyeshadow: [{ hex: '#F7CAC9', name: 'Rose Quartz' }, { hex: '#C9B8A8', name: 'Sand Beige' }],
      blush: [{ hex: '#FFB7B2', name: 'Coral Pink' }, { hex: '#FFD1DC', name: 'Peach Pink' }],
    },
    hair: { recommended: [{ name: 'Golden Brown', desc: 'A bright, warm brown' }, { name: 'Ash Brown', desc: 'A natural medium brown' }, { name: 'Light Caramel', desc: 'A bright, warm caramel shade' }], avoid: 'Cool black, blue black, ash gray' },
    fashion: { main: 'Ivory, peach, salmon', sub: 'Coral, mint, light blue', accent: 'Gold, yellow-green', tip: 'Add a coral accent to soft, clear pastels to bring out Light Spring radiance.' },
    attributes: { hue: 'Warm Yellow-Red', value: 'Light', chroma: 'Soft', clarity: 'Clear', base: 'Yellow Base', contrast: 'Low' },
    seasonal: { spring: 'Peach blouse + ivory slacks + gold accessories', summer: 'Mint linen shirt + white shorts + salmon sandals', autumn: 'Camel cardigan + cream pants + beige loafers', winter: 'Ivory turtleneck + light gray coat + gold earrings' },
  },
  '봄 브라이트': {
    bestColors: [
      { hex: '#FFD700', name: 'Golden Yellow' }, { hex: '#FF8C69', name: 'Salmon Coral' },
      { hex: '#90EE90', name: 'Mint Green' }, { hex: '#FF6F61', name: 'Coral Red' },
      { hex: '#FFA500', name: 'Orange' },   { hex: '#FFFACD', name: 'Lemon Cream' },
      { hex: '#40E0D0', name: 'Turquoise' },   { hex: '#FF69B4', name: 'Hot Pink' },
    ],
    worstColors: [
      { hex: '#708090', name: 'Slate Gray' }, { hex: '#4B0082', name: 'Indigo' },
      { hex: '#A9A9A9', name: 'Muted Gray' },    { hex: '#696969', name: 'Dim Gray' },
    ],
    makeup: {
      lip: [{ hex: '#FF6F61', name: 'Coral Red' }, { hex: '#FF8C69', name: 'Salmon Pink' }, { hex: '#FFA500', name: 'Orange Coral' }],
      foundation: [{ hex: '#FDEBD0', name: 'Peach Light N21' }, { hex: '#F5CBA7', name: 'Warm Beige W23' }],
      eyeshadow: [{ hex: '#FFD580', name: 'Gold' }, { hex: '#A0522D', name: 'Terracotta' }],
      blush: [{ hex: '#FF8C69', name: 'Salmon' }, { hex: '#FFA07A', name: 'Coral' }],
    },
    hair: { recommended: [{ name: 'Orange Brown', desc: 'A lively, warm orange-toned brown' }, { name: 'Golden Highlights', desc: 'Bright gold highlights blended in' }, { name: 'Light Copper', desc: 'A bright brown with a copper glow' }], avoid: 'Cool ash, blue black, colorless neutrals' },
    fashion: { main: 'Orange, coral, yellow', sub: 'Mint, turquoise, green', accent: 'Gold, red', tip: 'Contrasting pairs like coral + mint make the most of Bright Spring energy.' },
    attributes: { hue: 'Warm Yellow-Orange', value: 'Light-Medium', chroma: 'Bright', clarity: 'Clear', base: 'Yellow Base', contrast: 'Medium-High' },
    seasonal: { spring: 'Coral top + white denim + gold sneakers', summer: 'Yellow dress + turquoise accessories', autumn: 'Mustard jacket + orange top + camel pants', winter: 'Red coat + ivory turtleneck + gold belt' },
  },
  '여름 라이트': {
    bestColors: [
      { hex: '#E6C8D8', name: 'Rose Lilac' }, { hex: '#B0C4DE', name: 'Light Steel' },
      { hex: '#D8BFD8', name: 'Thistle Mauve' },  { hex: '#C9B1D3', name: 'Soft Lavender' },
      { hex: '#F0E6EF', name: 'Powder Pink' }, { hex: '#B0E0E6', name: 'Powder Blue' },
      { hex: '#E8E8E8', name: 'Light Silver' }, { hex: '#FFF5EE', name: 'Floral White' },
    ],
    worstColors: [
      { hex: '#FF6600', name: 'Orange' }, { hex: '#8B4513', name: 'Saddle Brown' },
      { hex: '#B8860B', name: 'Dark Goldenrod' }, { hex: '#228B22', name: 'Forest Green' },
    ],
    makeup: {
      lip: [{ hex: '#E8ADC8', name: 'Mauve Pink' }, { hex: '#D8A0B8', name: 'Rose Pink' }, { hex: '#C8B0D0', name: 'Lilac Pink' }],
      foundation: [{ hex: '#F5E6EF', name: 'Cool Ivory C10' }, { hex: '#E8D5DF', name: 'Pink Beige C21' }],
      eyeshadow: [{ hex: '#C9B1D3', name: 'Lavender' }, { hex: '#B0C4DE', name: 'Sky Blue' }],
      blush: [{ hex: '#E6C8D8', name: 'Light Rose' }, { hex: '#D8BFD8', name: 'Pink Lilac' }],
    },
    hair: { recommended: [{ name: 'Ash Brown', desc: 'A cool, polished ash brown' }, { name: 'Light Ash Blonde', desc: 'A bright, cool blonde' }, { name: 'Beige Brown', desc: 'A cool beige brown' }], avoid: 'Orange brown, golden blonde, copper' },
    fashion: { main: 'Lavender, powder blue, rose pink', sub: 'Soft white, silver gray', accent: 'Deep burgundy, navy', tip: 'Layering related shades like lavender + soft blue creates an elegant, cool look.' },
    attributes: { hue: 'Cool Pink-Blue', value: 'Light', chroma: 'Soft', clarity: 'Muted', base: 'Pink Base', contrast: 'Low' },
    seasonal: { spring: 'Lavender blouse + white skirt + silver flats', summer: 'Soft blue linen + powder pink accessories', autumn: 'Rose gray knit + deep burgundy pants', winter: 'Silvery white coat + light blue turtleneck' },
  },
  '여름 뮤트': {
    bestColors: [
      { hex: '#C4A0A0', name: 'Mauve Rose' }, { hex: '#A0B4C8', name: 'Steel Blue' },
      { hex: '#B8A8C8', name: 'Gray Lavender' }, { hex: '#9EB8B8', name: 'Teal Gray' },
      { hex: '#B8B0C8', name: 'Gray Purple' }, { hex: '#C8B8B8', name: 'Rose Gray' },
      { hex: '#A8B8C8', name: 'Muted Steel' }, { hex: '#D8CCC8', name: 'Pinkish Beige' },
    ],
    worstColors: [
      { hex: '#FF4500', name: 'Orange Red' }, { hex: '#FFD700', name: 'Bright Yellow' },
      { hex: '#00FF00', name: 'Lime Green' },  { hex: '#FF69B4', name: 'Hot Pink' },
    ],
    makeup: {
      lip: [{ hex: '#C4A0A0', name: 'Mauve Rose' }, { hex: '#B8A8C8', name: 'Rose Mauve' }, { hex: '#A89098', name: 'Muted Rose' }],
      foundation: [{ hex: '#E8D5DF', name: 'Cool Beige C22' }, { hex: '#DCC8D5', name: 'Pink Beige C31' }],
      eyeshadow: [{ hex: '#B8A8C8', name: 'Lilac Gray' }, { hex: '#A0B4C8', name: 'Muted Blue' }],
      blush: [{ hex: '#C4A0A0', name: 'Muted Rose' }, { hex: '#B8A8B8', name: 'Mauve' }],
    },
    hair: { recommended: [{ name: 'Ash Gray Brown', desc: 'A cool, muted gray-brown' }, { name: 'Cool Dark Brown', desc: 'A deep, cool dark brown' }, { name: 'Light Ash', desc: 'A light ash shade' }], avoid: 'Orange brown, copper, red brown' },
    fashion: { main: 'Gray blue, muted lilac, rose gray', sub: 'Deep navy, charcoal gray', accent: 'Burgundy, dark purple', tip: 'Keeping colors at a similar softness, like gray blue + muted rose, looks refined.' },
    attributes: { hue: 'Cool Pink-Gray', value: 'Medium', chroma: 'Muted', clarity: 'Muted', base: 'Pink Base', contrast: 'Low-Medium' },
    seasonal: { spring: 'Muted lavender blouse + gray slacks', summer: 'Gray blue linen shirt + rose skirt', autumn: 'Charcoal knit + rose gray pants + burgundy scarf', winter: 'Deep navy coat + muted pink top' },
  },
  '가을 뮤트': {
    bestColors: [
      { hex: '#C8A882', name: 'Camel Beige' }, { hex: '#8B7355', name: 'Taupe Brown' },
      { hex: '#A0785A', name: 'Terracotta Brown' }, { hex: '#D4A574', name: 'Sand Beige' },
      { hex: '#8B6914', name: 'Olive Gold' }, { hex: '#B89878', name: 'Mocha Beige' },
      { hex: '#C4A87A', name: 'Mustard Beige' }, { hex: '#9A7B5A', name: 'Khaki Brown' },
    ],
    worstColors: [
      { hex: '#FF69B4', name: 'Hot Pink' }, { hex: '#00BFFF', name: 'Deep Sky Blue' },
      { hex: '#9400D3', name: 'Dark Violet' }, { hex: '#FF4500', name: 'Orange Red' },
    ],
    makeup: {
      lip: [{ hex: '#C8A882', name: 'Camel' }, { hex: '#A0785A', name: 'Terracotta' }, { hex: '#8B6914', name: 'Mustard Brown' }],
      foundation: [{ hex: '#F5CBA7', name: 'Warm Beige W23' }, { hex: '#EDBB99', name: 'Camel Beige W31' }],
      eyeshadow: [{ hex: '#C4A87A', name: 'Golden Beige' }, { hex: '#8B6914', name: 'Olive Gold' }],
      blush: [{ hex: '#C8A882', name: 'Peach Beige' }, { hex: '#E5AA70', name: 'Salmon Beige' }],
    },
    hair: { recommended: [{ name: 'Dark Caramel Brown', desc: 'A deep, warm caramel brown' }, { name: 'Olive Brown', desc: 'A dark brown with a hint of green' }, { name: 'Dark Chocolate', desc: 'A soft, deep chocolate brown' }], avoid: 'Ash blonde, platinum, bright cool shades' },
    fashion: { main: 'Camel, beige, terracotta', sub: 'Olive, mustard, khaki', accent: 'Burgundy, dark brown', tip: 'Warm, low-chroma pairs like camel + olive bring out the grown-up warmth of Muted Autumn.' },
    attributes: { hue: 'Warm Yellow-Brown', value: 'Medium', chroma: 'Muted', clarity: 'Muted', base: 'Yellow Base', contrast: 'Medium' },
    seasonal: { spring: 'Beige jacket + white top + camel pants', summer: 'Olive linen shirt + khaki shorts', autumn: 'Terracotta knit + mustard skirt + brown boots', winter: 'Camel wool coat + burgundy turtleneck + dark brown pants' },
  },
  '가을 딥': {
    bestColors: [
      { hex: '#7B3F00', name: 'Dark Chocolate' }, { hex: '#8B4513', name: 'Saddle Brown' },
      { hex: '#4A3728', name: 'Espresso' }, { hex: '#6B3A2A', name: 'Deep Terracotta' },
      { hex: '#556B2F', name: 'Dark Olive' }, { hex: '#704214', name: 'Bourbon Brown' },
      { hex: '#8B6914', name: 'Dark Gold' }, { hex: '#5C4033', name: 'Deep Cocoa' },
    ],
    worstColors: [
      { hex: '#FFB6C1', name: 'Light Pink' }, { hex: '#E0E0FF', name: 'Light Lavender' },
      { hex: '#B0E0E6', name: 'Powder Blue' }, { hex: '#98FB98', name: 'Pale Green' },
    ],
    makeup: {
      lip: [{ hex: '#7B3F00', name: 'Brick Red' }, { hex: '#8B0000', name: 'Deep Red' }, { hex: '#A0522D', name: 'Terracotta' }],
      foundation: [{ hex: '#EDBB99', name: 'Camel Beige W31' }, { hex: '#E0A080', name: 'Deep Warm W41' }],
      eyeshadow: [{ hex: '#556B2F', name: 'Dark Olive' }, { hex: '#7B3F00', name: 'Dark Brown' }],
      blush: [{ hex: '#8B4513', name: 'Terracotta' }, { hex: '#A0522D', name: 'Brick' }],
    },
    hair: { recommended: [{ name: 'Deep Espresso', desc: 'A rich, deep espresso black' }, { name: 'Dark Olive Brown', desc: 'A very dark brown with a green cast' }, { name: 'Burgundy Brown', desc: 'A deep brown with a red cast' }], avoid: 'Light brown, blonde, bright highlights' },
    fashion: { main: 'Dark brown, espresso, burgundy', sub: 'Dark olive, khaki', accent: 'Deep gold, red', tip: 'Pairs with little difference in lightness, like espresso + burgundy, maximize Deep Autumn intensity.' },
    attributes: { hue: 'Warm Deep Brown-Red', value: 'Deep', chroma: 'Muted-Rich', clarity: 'Muted', base: 'Yellow Base', contrast: 'Medium-High' },
    seasonal: { spring: 'Burgundy jacket + camel top + dark brown pants', summer: 'Dark olive shirt + khaki pants', autumn: 'Deep brown coat + espresso turtleneck + leather boots', winter: 'Dark burgundy wool coat + black top + gold accessories' },
  },
  '겨울 브라이트': {
    bestColors: [
      { hex: '#CC0000', name: 'True Red' },  { hex: '#0000CD', name: 'Royal Blue' },
      { hex: '#FFFFFF', name: 'Pure White' }, { hex: '#111111', name: 'True Black' },
      { hex: '#9400D3', name: 'Violet' },   { hex: '#00CED1', name: 'Dark Turquoise' },
      { hex: '#FF00FF', name: 'Magenta' },     { hex: '#006400', name: 'Dark Green' },
    ],
    worstColors: [
      { hex: '#C8A882', name: 'Camel Beige' }, { hex: '#FFDAB9', name: 'Peach' },
      { hex: '#C4A0A0', name: 'Muted Rose' },  { hex: '#D4A574', name: 'Sand Beige' },
    ],
    makeup: {
      lip: [{ hex: '#CC0000', name: 'True Red' }, { hex: '#9400D3', name: 'Berry Purple' }, { hex: '#FF1493', name: 'Deep Pink' }],
      foundation: [{ hex: '#F5E6EF', name: 'Cool Ivory C10' }, { hex: '#E8D5DF', name: 'Pink Fair C21' }],
      eyeshadow: [{ hex: '#111111', name: 'Black' }, { hex: '#0000CD', name: 'Navy Blue' }],
      blush: [{ hex: '#CC4488', name: 'Pink Magenta' }, { hex: '#9B2335', name: 'Deep Rose' }],
    },
    hair: { recommended: [{ name: 'Blue Black', desc: 'A cool, crisp blue-based black' }, { name: 'Platinum Silver', desc: 'A bright, cool silver' }, { name: 'Natural Black', desc: 'A pure, crisp black' }], avoid: 'Orange brown, golden blonde, red brown, caramel' },
    fashion: { main: 'True white, true black, true red', sub: 'Royal blue, violet', accent: 'Magenta, silver', tip: 'High-contrast pairs like black + red bring out Bright Winter boldness.' },
    attributes: { hue: 'Cool Blue-Pink', value: 'Light-Deep', chroma: 'Bright', clarity: 'Clear', base: 'Pink Base', contrast: 'High' },
    seasonal: { spring: 'White blouse + navy pants + red statement bag', summer: 'Blue and white striped nautical look', autumn: 'Black coat + red top + silver accessories', winter: 'Pure white coat + black turtleneck + violet scarf' },
  },
  '겨울 딥': {
    bestColors: [
      { hex: '#1C1C2E', name: 'Black Purple' }, { hex: '#003366', name: 'Dark Navy' },
      { hex: '#2C3E50', name: 'Midnight Blue' }, { hex: '#800020', name: 'Burgundy' },
      { hex: '#006060', name: 'Deep Teal' }, { hex: '#4B0082', name: 'Indigo' },
      { hex: '#1A1A1A', name: 'Deep Black' }, { hex: '#36013F', name: 'Deep Purple' },
    ],
    worstColors: [
      { hex: '#FFDAB9', name: 'Peach' }, { hex: '#FFD580', name: 'Golden Yellow' },
      { hex: '#C8A882', name: 'Camel' }, { hex: '#98FB98', name: 'Pale Green' },
    ],
    makeup: {
      lip: [{ hex: '#800020', name: 'Burgundy' }, { hex: '#4B0082', name: 'Plum' }, { hex: '#CC0000', name: 'Deep Red' }],
      foundation: [{ hex: '#DCC8D5', name: 'Pink Beige C31' }, { hex: '#CCB8C8', name: 'Cool Deep C41' }],
      eyeshadow: [{ hex: '#2C3E50', name: 'Smoky Navy' }, { hex: '#4B0082', name: 'Deep Purple' }],
      blush: [{ hex: '#800020', name: 'Deep Rose' }, { hex: '#9B2335', name: 'Dark Berry' }],
    },
    hair: { recommended: [{ name: 'Blue Black', desc: 'The deepest, coolest blue black' }, { name: 'Natural Black', desc: 'A deep, crisp black' }, { name: 'Dark Burgundy', desc: 'A very dark burgundy' }], avoid: 'Browns, golden shades, light colors in general' },
    fashion: { main: 'Deep black, midnight navy, burgundy', sub: 'Indigo, deep teal', accent: 'Silver, deep gold', tip: 'Playing with lightness inside dark shades, like black + burgundy or navy + indigo, completes the drama of Deep Winter.' },
    attributes: { hue: 'Cool Blue-Red', value: 'Deep', chroma: 'Clear-Rich', clarity: 'Clear', base: 'Pink Base', contrast: 'High' },
    seasonal: { spring: 'Navy blazer + white top + black pants', summer: 'Deep burgundy shirt + black pants', autumn: 'Black coat + burgundy turtleneck + dark navy pants', winter: 'Midnight navy coat + black + silver accessories' },
  },
};
