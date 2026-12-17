import type { PersonalColorType, Season, Tone } from '@/types';

export interface ColorSwatch {
  hex: string;
  name: string;
}

export const TYPE_EN: Record<PersonalColorType, string> = {
  '봄 라이트':    'Light Spring',
  '봄 브라이트':  'Bright Spring',
  '여름 라이트':  'Light Summer',
  '여름 뮤트':    'Muted Summer',
  '가을 뮤트':    'Muted Autumn',
  '가을 딥':      'Deep Autumn',
  '겨울 브라이트': 'Bright Winter',
  '겨울 딥':      'Deep Winter',
};

// 화면 표시용 전체 이름 (영어판). 내부 키는 한국어 그대로 둔다.
export const TYPE_DISPLAY: Record<PersonalColorType, string> = {
  '봄 라이트':    'Light Spring (Warm)',
  '봄 브라이트':  'Bright Spring (Warm)',
  '여름 라이트':  'Light Summer (Cool)',
  '여름 뮤트':   'Muted Summer (Cool)',
  '가을 뮤트':   'Muted Autumn (Warm)',
  '가을 딥':     'Deep Autumn (Warm)',
  '겨울 브라이트': 'Bright Winter (Cool)',
  '겨울 딥':     'Deep Winter (Cool)',
};

export const SEASON_EN: Record<Season, string> = {
  봄: 'Spring',
  여름: 'Summer',
  가을: 'Autumn',
  겨울: 'Winter',
};

export const TONE_EN: Record<Tone, string> = {
  웜톤: 'Warm',
  쿨톤: 'Cool',
};

export const SEASON_GRADIENT: Record<Season, string> = {
  봄: 'from-rose-50 via-amber-50/50',
  여름: 'from-sky-50 via-pink-50/50',
  가을: 'from-amber-50 via-orange-50/50',
  겨울: 'from-violet-50 via-indigo-50/50',
};

export const TYPE_PALETTE: Record<PersonalColorType, [ColorSwatch, ColorSwatch, ColorSwatch]> = {
  '봄 라이트': [
    { hex: '#FFB6C1', name: 'Baby Pink' },
    { hex: '#FFDAB9', name: 'Peach Beige' },
    { hex: '#B0E0E6', name: 'Powder Blue' },
  ],
  '봄 브라이트': [
    { hex: '#FFD580', name: 'Golden Yellow' },
    { hex: '#FF8C69', name: 'Salmon Coral' },
    { hex: '#90EE90', name: 'Mint Green' },
  ],
  '여름 라이트': [
    { hex: '#E6C8D8', name: 'Rose Lilac' },
    { hex: '#B0C4DE', name: 'Light Steel' },
    { hex: '#D8BFD8', name: 'Thistle Mauve' },
  ],
  '여름 뮤트': [
    { hex: '#C4A0A0', name: 'Mauve Rose' },
    { hex: '#A0B4C8', name: 'Steel Blue' },
    { hex: '#B8A8C8', name: 'Gray Lavender' },
  ],
  '가을 뮤트': [
    { hex: '#C8A882', name: 'Camel Beige' },
    { hex: '#8B7355', name: 'Taupe Brown' },
    { hex: '#A0A878', name: 'Olive Khaki' },
  ],
  '가을 딥': [
    { hex: '#7B3F00', name: 'Chocolate Brown' },
    { hex: '#556B2F', name: 'Dark Olive' },
    { hex: '#8B2500', name: 'Burnt Sienna' },
  ],
  '겨울 브라이트': [
    { hex: '#CC0000', name: 'True Red' },
    { hex: '#1A1AFF', name: 'Royal Blue' },
    { hex: '#00CC66', name: 'Emerald' },
  ],
  '겨울 딥': [
    { hex: '#1C1C2E', name: 'Deep Navy' },
    { hex: '#2E0854', name: 'Dark Purple' },
    { hex: '#1A3A2A', name: 'Deep Forest' },
  ],
};

// 타입별 서사형 설명 (report_content 없을 때 폴백)
export const TYPE_DESCRIPTION: Record<PersonalColorType, string> = {
  '봄 라이트':    'The colors you picked weren\'t wrong. They just weren\'t yours. As a Light Spring, soft and clear colors like peach, baby pink and milky white make your skin look its brightest.',
  '봄 브라이트':  'Your colors are brighter and warmer than you think. As a Bright Spring, saturated warm shades like coral, orange and golden yellow bring a healthy glow to your skin.',
  '여름 라이트':  'Your colors shine brighter the softer they get. As a Light Summer, clear and gentle cool shades like lavender, rose pink and powder blue bring out a natural, fresh look.',
  '여름 뮤트':   'Polish doesn\'t come from loud colors. As a Muted Summer, softened cool shades like gray lavender, mauve rose and steel blue give you a calm, refined presence.',
  '가을 뮤트':   'Your charm is deep and warm. As a Muted Autumn, earthy shades like camel, terracotta and olive make your skin look richer and more radiant.',
  '가을 딥':     'Bold colors aren\'t scary for you. They\'re your strength. As a Deep Autumn, dark, rich warm shades like deep brown, burnt sienna and dark olive look the most natural on you.',
  '겨울 브라이트': 'You\'re one of the rare types who can wear pure, vivid color. As a Bright Winter, clear cool shades like true red, royal blue and emerald make your features stand out.',
  '겨울 딥':     'Your colors get stronger the deeper they go. As a Deep Winter, deep cool shades like midnight navy, deep burgundy and dark purple give you a striking, mysterious presence.',
};

// 타입별 대표 단색 (OG 이미지·미리보기용)
export const TYPE_REPRESENTATIVE: Record<PersonalColorType, string> = {
  '봄 라이트':    '#FFB6C1',
  '봄 브라이트':  '#FFD580',
  '여름 라이트':  '#E6C8D8',
  '여름 뮤트':   '#C4A0A0',
  '가을 뮤트':   '#C8A882',
  '가을 딥':     '#7B3F00',
  '겨울 브라이트': '#CC0000',
  '겨울 딥':     '#1C1C2E',
};

// 크림(#F5EFE7) 위 대비가 4.5:1 이 될 때까지 색을 같은 색조로 어둡게 한다.
export function readableOnCream(hex: string): string {
  const lum = (r: number, g: number, b: number) =>
    [r, g, b]
      .map((v) => v / 255)
      .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
      .reduce((acc, c, i) => acc + c * [0.2126, 0.7152, 0.0722][i], 0);
  const creamL = lum(0xf5, 0xef, 0xe7);
  let [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  for (let k = 0; k < 40 && (creamL + 0.05) / (lum(r, g, b) + 0.05) < 4.6; k++) {
    [r, g, b] = [r, g, b].map((v) => Math.round(v * 0.93));
  }
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
}
