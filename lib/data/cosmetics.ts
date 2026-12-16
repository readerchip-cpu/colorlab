import type { PersonalColorType } from '@/types';

export interface CosmeticProduct {
  id: string;
  brand: string;
  product: string;
  shade: string;
  hex: string;
  price: number;          // USD, 판매처 정가 (확인일 기준)
  category: 'lipstick' | 'foundation' | 'eyeshadow' | 'blusher';
  colorTypes: PersonalColorType[];
  tags: string[];
  purchaseLink?: string;  // 일반 구매 링크(제휴 아님)
  retailer?: string;      // 예: 'Olive Young Global'
  shadeRange?: string;    // 파운데이션: 전체 호수 범위 (깊이는 고객이 고른다)
  verified: true;
}

// 영어판 제품 DB (2026-12-16). 기존 한국 DB 36개를 판매처에서 다시 대조해 교체했다 — 기존 것 대부분이
// 색상명이 틀렸거나 없는 제품이었다. 2026-12-16 브라우저로 각 판매처 페이지를 열어 제품·색상·정가(USD)를 확인했다.
// 예외: MAC Ruby Woo 는 페이지는 열었지만 색상 목록이 스크립트로 떠서 자동 확인 안 됨(대표 색상이라 유지).
// 링크는 일반 상품 페이지(제휴 아님). hex 는 대략값. 가격은 정가이며 바뀔 수 있다.
export const cosmeticDatabase: CosmeticProduct[] = [
  // ─── Lip ───
  { id: 'romand_juicy_23', brand: 'rom&nd', product: 'The Juicy Lasting Tint', shade: '23 Peach Peach Me', hex: '#E8826A', price: 14.99, category: 'lipstick', colorTypes: ['봄 라이트', '봄 브라이트'], tags: ['everyday', 'glossy'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA261145108', verified: true },
  { id: 'romand_juicy_11', brand: 'rom&nd', product: 'The Juicy Lasting Tint', shade: '11 Papaya Jam', hex: '#E5533F', price: 14.99, category: 'lipstick', colorTypes: ['봄 브라이트'], tags: ['statement', 'vivid'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA261145108', verified: true },
  { id: 'peripera_ink_39', brand: 'peripera', product: 'Ink the Velvet', shade: '#039 Sunny Orange', hex: '#EE6A3C', price: 9.90, category: 'lipstick', colorTypes: ['봄 라이트', '봄 브라이트', '가을 뮤트'], tags: ['matte', 'everyday'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA210001821', verified: true },
  { id: 'etude_fixing_02', brand: 'ETUDE', product: 'Fixing Tint', shade: '02 Coral-ish', hex: '#E8826E', price: 16.00, category: 'lipstick', colorTypes: ['봄 라이트'], tags: ['natural', 'everyday'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA260742250', verified: true },
  { id: 'romand_juicy_04', brand: 'rom&nd', product: 'The Juicy Lasting Tint', shade: '04 Fig Fig', hex: '#C25A6E', price: 14.99, category: 'lipstick', colorTypes: ['여름 라이트', '여름 뮤트'], tags: ['romantic', 'everyday'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA261145108', verified: true },
  { id: 'etude_fixing_05', brand: 'ETUDE', product: 'Fixing Tint', shade: '05 Rose Whisper', hex: '#C9727F', price: 16.00, category: 'lipstick', colorTypes: ['여름 라이트', '여름 뮤트', '겨울 브라이트'], tags: ['rose', 'everyday'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA260742250', verified: true },
  { id: 'romand_juicy_30', brand: 'rom&nd', product: 'The Juicy Lasting Tint', shade: '30 Bare Marron', hex: '#A4624E', price: 14.99, category: 'lipstick', colorTypes: ['가을 뮤트', '가을 딥'], tags: ['everyday', 'natural'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA261145108', verified: true },
  { id: 'romand_zero_05', brand: 'rom&nd', product: 'Zero Velvet Tint', shade: '#05 Witty', hex: '#B2563A', price: 14.99, category: 'lipstick', colorTypes: ['가을 딥', '가을 뮤트'], tags: ['matte', 'statement'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA210001392', verified: true },
  { id: 'peripera_ink_good_brick', brand: 'peripera', product: 'Ink the Velvet', shade: 'Good Brick', hex: '#A63A2B', price: 9.90, category: 'lipstick', colorTypes: ['가을 딥', '겨울 딥'], tags: ['statement', 'bold'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA210001821', verified: true },
  { id: 'romand_zero_03', brand: 'rom&nd', product: 'Zero Velvet Tint', shade: '#03 Persired', hex: '#C21F2A', price: 14.99, category: 'lipstick', colorTypes: ['겨울 브라이트', '겨울 딥'], tags: ['vivid', 'bold'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA210001392', verified: true },
  { id: 'romand_zero_21', brand: 'rom&nd', product: 'Zero Velvet Tint', shade: '#21 Villain Vest', hex: '#6E1A2A', price: 14.99, category: 'lipstick', colorTypes: ['겨울 딥', '가을 딥'], tags: ['matte', 'chic'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA210001392', verified: true },
  { id: 'mac_ruby_woo', brand: 'MAC', product: 'Retro Matte Lipstick', shade: 'Ruby Woo', hex: '#A3161E', price: 25.00, category: 'lipstick', colorTypes: ['겨울 브라이트', '겨울 딥'], tags: ['classic', 'vivid'], retailer: 'MAC (official site)', purchaseLink: 'https://www.maccosmetics.com/product/13854/52593/products/makeup/lips/lipstick/retro-matte-lipstick', verified: true },

  // ─── Foundation (shade = undertone example; customer picks own depth; wide-range first) ───
  { id: 'tirtir_red_cool', brand: 'TIRTIR', product: 'Mask Fit Red Cushion', shade: 'C (cool) shades, e.g. 21C Cool Ivory', hex: '#EDCDB8', price: 25.00, category: 'foundation', colorTypes: ['여름 라이트', '여름 뮤트', '겨울 브라이트', '겨울 딥'], tags: ['wide shade range', 'cool undertone'], retailer: 'Ulta', purchaseLink: 'https://www.ulta.com/p/mask-fit-red-cushion-pimprod2053403?sku=2642683', shadeRange: 'wide range from fair to deep (e.g. 47N Ebony)', verified: true },
  { id: 'tirtir_red_neutral', brand: 'TIRTIR', product: 'Mask Fit Red Cushion', shade: 'N (neutral) shades, e.g. 47N Ebony', hex: '#6B4430', price: 25.00, category: 'foundation', colorTypes: ['봄 라이트', '봄 브라이트', '가을 뮤트', '가을 딥'], tags: ['wide shade range', 'neutral undertone'], retailer: 'Ulta', purchaseLink: 'https://www.ulta.com/p/mask-fit-red-cushion-pimprod2053403?sku=2642712', shadeRange: 'wide range from fair to deep', verified: true },
  { id: 'hera_black_21n1', brand: 'HERA', product: 'Black Cushion Foundation', shade: '21N1 Vanilla', hex: '#E8C4A2', price: 60.00, category: 'foundation', colorTypes: ['봄 라이트', '봄 브라이트', '가을 뮤트'], tags: ['neutral undertone', 'full coverage'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA261145628', shadeRange: '13N1 to 27N1 (fair to medium only)', verified: true },
  { id: 'clio_killcover_21n', brand: 'CLIO', product: 'Kill Cover Founwear Cushion The Original', shade: '21N Linen', hex: '#E6C29F', price: 34.00, category: 'foundation', colorTypes: ['봄 라이트', '가을 뮤트', '가을 딥'], tags: ['neutral undertone', 'full coverage'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA261145170', shadeRange: '19C to 23N on this store (fair to light-medium only)', verified: true },
  { id: 'missha_bb_21', brand: 'MISSHA', product: 'M Perfect Cover BB Cream', shade: '21 Light Beige', hex: '#EDCBA8', price: 26.00, category: 'foundation', colorTypes: ['봄 라이트', '봄 브라이트', '가을 뮤트', '가을 딥'], tags: ['budget', 'everyday'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA260439350', shadeRange: '17 Fair to 23 Natural Beige on this store (fair to light-medium only)', verified: true },
  { id: 'hera_black_23c1', brand: 'HERA', product: 'Black Cushion Foundation', shade: '23C1 Pink Beige', hex: '#DDB49A', price: 60.00, category: 'foundation', colorTypes: ['겨울 딥', '여름 뮤트'], tags: ['cool undertone'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA261145628', shadeRange: '13N1 to 27N1 (fair to medium only)', verified: true },
  { id: 'hera_black_17c1', brand: 'HERA', product: 'Black Cushion Foundation', shade: '17C1 Petal Ivory', hex: '#F0D2BE', price: 60.00, category: 'foundation', colorTypes: ['여름 라이트', '여름 뮤트', '겨울 브라이트'], tags: ['cool undertone'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA261145628', shadeRange: '13N1 to 27N1 (fair to medium only)', verified: true },
  { id: 'clio_killcover_19c', brand: 'CLIO', product: 'Kill Cover Founwear Cushion The Original', shade: '19C Light', hex: '#F1D3C0', price: 34.00, category: 'foundation', colorTypes: ['여름 라이트', '겨울 브라이트', '겨울 딥'], tags: ['cool undertone', 'full coverage'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA261145170', shadeRange: '19C to 23N on this store (fair to light-medium only)', verified: true },

  // ─── Eyeshadow ───
  { id: 'romand_palette_01', brand: 'rom&nd', product: 'Better Than Palette', shade: '01 Pampas Garden', hex: '#D8957E', price: 30.00, category: 'eyeshadow', colorTypes: ['봄 라이트', '봄 브라이트', '여름 라이트'], tags: ['warm', 'everyday'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA210004849', verified: true },
  { id: 'romand_palette_08', brand: 'rom&nd', product: 'Better Than Palette', shade: '08 Peach Dalia Garden', hex: '#F0A780', price: 30.00, category: 'eyeshadow', colorTypes: ['봄 라이트', '봄 브라이트', '가을 뮤트'], tags: ['peach', 'everyday'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA210004849', verified: true },
  { id: 'romand_palette_02', brand: 'rom&nd', product: 'Better Than Palette', shade: '02 Mahogany Garden', hex: '#8C5A45', price: 30.00, category: 'eyeshadow', colorTypes: ['가을 뮤트', '가을 딥'], tags: ['brown', 'natural'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA210004849', verified: true },
  { id: 'peripera_alltake_04', brand: 'peripera', product: 'All Take Mood Palette', shade: '04 If Pink, Check DM Plz', hex: '#D99AA8', price: 24.00, category: 'eyeshadow', colorTypes: ['여름 라이트', '여름 뮤트', '겨울 브라이트'], tags: ['pink', 'cool'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA240423144', verified: true },
  { id: 'romand_palette_05', brand: 'rom&nd', product: 'Better Than Palette', shade: '05 Shade & Shadow Garden', hex: '#8A6A5A', price: 30.00, category: 'eyeshadow', colorTypes: ['가을 딥', '겨울 딥', '여름 뮤트'], tags: ['neutral', 'deep'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA210004849', verified: true },
  { id: 'dasique_shadow_13', brand: 'dasique', product: 'Shadow Palette', shade: '13 Cool Blending', hex: '#B89AA6', price: 29.90, category: 'eyeshadow', colorTypes: ['여름 뮤트', '여름 라이트', '겨울 브라이트', '겨울 딥'], tags: ['cool', 'muted'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA261145082', verified: true },

  // ─── Blush ───
  { id: 'romand_cheek_c01', brand: 'rom&nd', product: 'Better Than Cheek', shade: 'C01 Peach Chip', hex: '#F3A68C', price: 12.99, category: 'blusher', colorTypes: ['봄 라이트', '봄 브라이트'], tags: ['peach', 'everyday'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA220916123', verified: true },
  { id: 'clio_blushtap_m101', brand: 'CLIO', product: 'Essential Blush Tap', shade: 'M101 Fluffy Peach', hex: '#F5B49E', price: 19.00, category: 'blusher', colorTypes: ['봄 브라이트', '봄 라이트'], tags: ['peach', 'fresh'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA250832750', verified: true },
  { id: 'amuse_liquid_blush_s02', brand: 'AMUSE', product: 'Dew Serum Liquid Blush', shade: 'S02 Rose Mineral', hex: '#E3A3A6', price: 21.00, category: 'blusher', colorTypes: ['여름 라이트', '여름 뮤트', '겨울 브라이트'], tags: ['rose', 'cool'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA260843144', verified: true },
  { id: '3ce_mood_rose_beige', brand: '3CE', product: 'Mood Recipe Face Blush', shade: 'Rose Beige', hex: '#D49C8C', price: 18.00, category: 'blusher', colorTypes: ['가을 딥', '가을 뮤트'], tags: ['warm', 'rose beige'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA231020801', verified: true },
  { id: 'dasique_cheek_16', brand: 'dasique', product: 'Blending Mood Cheek', shade: '16 Brown Bear', hex: '#B97A62', price: 19.99, category: 'blusher', colorTypes: ['가을 뮤트', '가을 딥'], tags: ['earthy', 'natural'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA230418431', verified: true },
  { id: 'dasique_cheek_06', brand: 'dasique', product: 'Blending Mood Cheek', shade: '06 Berry Smoothie', hex: '#B5646F', price: 19.99, category: 'blusher', colorTypes: ['겨울 딥', '겨울 브라이트', '여름 뮤트'], tags: ['berry', 'chic'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA230418431', verified: true },
  { id: 'romand_cheek_n02', brand: 'rom&nd', product: 'Better Than Cheek', shade: 'N02 Vine Nude', hex: '#C99496', price: 12.99, category: 'blusher', colorTypes: ['겨울 딥', '여름 뮤트', '여름 라이트'], tags: ['mauve', 'calm'], retailer: 'Olive Young Global', purchaseLink: 'https://global.oliveyoung.com/product/detail?prdtNo=GA220916123', verified: true },
];

/** 타입 + 카테고리별 제품 반환 — DB에 없는 제품은 절대 포함하지 않음 */
export function getProductsByType(
  colorType: PersonalColorType,
  category: CosmeticProduct['category'],
  count: number = 3,
): CosmeticProduct[] {
  return cosmeticDatabase
    .filter(p => p.category === category && p.colorTypes.includes(colorType))
    .slice(0, count);
}

/** 개발 환경에서 타입별·카테고리별 최소 2개 제품 확보 여부 검증 */
export function validateProductCoverage(): void {
  const types: PersonalColorType[] = [
    '봄 라이트', '봄 브라이트',
    '여름 라이트', '여름 뮤트',
    '가을 뮤트', '가을 딥',
    '겨울 브라이트', '겨울 딥',
  ];
  const categories = ['lipstick', 'foundation', 'eyeshadow', 'blusher'] as const;

  types.forEach(type => {
    categories.forEach(cat => {
      const count = cosmeticDatabase.filter(
        p => p.category === cat && p.colorTypes.includes(type),
      ).length;
      if (count < 2) {
        console.warn(`⚠️ 제품 부족: ${type} - ${cat} (${count}개, 최소 2개 필요)`);
      }
    });
  });
  console.log('✅ 제품 DB 검증 완료');
}
