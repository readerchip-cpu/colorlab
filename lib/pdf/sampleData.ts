import type { ReportData } from '@/types/report';

const SAMPLE_REPORT_DATA: ReportData = {
  meta: {
    typeName: 'Light Spring',
    typeNameKr: '봄 라이트',
    toneStrength: 'Soft Light tendency, Yellow Base',
    accentColor: '#F4A460',
    customerName: 'Emma',
    analysisDate: '2026-05-14',
  },
  personalIntro: {
    greeting: 'Hi Emma! Here is your personal color guide from ColorLab.',
    colorTypeDescription: {
      summary: 'Light Spring — a soft, warm light tone with a yellow undertone',
      characteristics: [
        'Warm coloring with a yellow undertone (Warm Hue)',
        'Bright, high lightness (High Value)',
        'Soft, clean color (Soft Chroma · Clear)',
      ],
      bestFor: 'Brings out a fresh, radiant look and a soft, gentle charm.',
    },
    photoImpression: 'Emma, your skin has a warm yellow undertone with a soft, bright quality. You have a natural, sunlit look.',
    keyFinding: 'Emma, you are clearly a Light Spring, with a soft, low-contrast tendency that makes your look even gentler.',
  },
  analysis: {
    quadrant: { warmCool: 65, lightDeep: 30 },
    fourAttributes: {
      hue: 'Warm Yellow-Red',
      value: 'Light',
      chroma: 'Soft Muted',
      clarity: 'Clear',
    },
    base: 'Yellow Base',
    contrast: 'Low Contrast',
    keyInsight: 'Emma, you have a warm, soft tone with a yellow undertone. High value, soft chroma and clear clarity give you the radiance of spring with a touch of summer softness.',
  },
  palette: {
    best: [
      { hex: '#FFB347', name: 'Peach Orange' },
      { hex: '#F4A7B9', name: 'Coral Pink' },
      { hex: '#FFDAB9', name: 'Peach Beige' },
      { hex: '#FFD700', name: 'Gold Yellow' },
      { hex: '#FF8C69', name: 'Salmon' },
      { hex: '#98FB98', name: 'Light Green' },
      { hex: '#87CEEB', name: 'Sky Blue' },
      { hex: '#F5DEB3', name: 'Wheat Beige' },
    ],
    worst: [
      { hex: '#2F4F4F', name: 'Dark Green', reason: 'Dulls skin' },
      { hex: '#191970', name: 'Navy Black', reason: 'Brings out yellow' },
      { hex: '#800000', name: 'Dark Burgundy', reason: 'Looks drained' },
      { hex: '#808080', name: 'Charcoal Gray', reason: 'Washes you out' },
    ],
    stylingNotes: [
      'Build outfits from pastels and add a coral accent to make the most of Light Spring radiance.',
    ],
  },
  makeup: {
    lipstick: [],
    foundation: [],
    eyeshadow: [],
    blusher: [],
    tips: [
      'Emma, a yellow-undertone foundation (N10–N20) suits you naturally.',
      'Coral and peach lip colors make your skin look bright and fresh.',
      'For eyeshadow, choose soft, clear shades like rose quartz and sand beige.',
      'Use peach or salmon blush for a natural, radiant flush.',
      'Finish with a light, natural glow to complete the clear Light Spring look.',
    ],
  },
  hair: {
    recommended: [
      { name: 'Golden Brown', description: 'A warm golden brown that brightens your face' },
      { name: 'Light Caramel', description: 'A soft caramel for a lively look' },
      { name: 'Ash Brown', description: 'A natural brown with a hint of coolness' },
    ],
    avoid: [
      { name: 'Blue Black', reason: 'Too cold for your skin tone' },
      { name: 'Ash Gray', reason: 'So cool it makes your face look washed out' },
    ],
  },
  fashion: {
    main: ['Ivory', 'Peach', 'Salmon'],
    sub: ['Mint', 'Light Blue', 'Coral'],
    accent: ['Gold', 'Yellow Green'],
    tips: [
      'Start with pastels and add a coral accent to bring out Light Spring radiance.',
      'Gold accessories blend with your skin tone more naturally than silver.',
      'Bright, clear pastel combinations suit you best overall.',
    ],
  },
  seasonalStyling: {
    spring: {
      title: 'Fresh Picnic Look',
      description: 'Pair a peach blouse with ivory slacks and finish with gold accessories. A coral lip adds life for the perfect spring look.',
      mustHaves: [
        { icon: '👗', label: 'Peach blouse' },
        { icon: '👖', label: 'Ivory slacks' },
        { icon: '✨', label: 'Gold accessories' },
      ],
      colors: [
        { name: 'Peach', hex: '#FFDAB9' },
        { name: 'Ivory', hex: '#FFFFF0' },
        { name: 'Gold', hex: '#FFD700' },
      ],
    },
    summer: {
      title: 'Cool Resort Look',
      description: 'Pair a mint linen shirt with white shorts and add salmon sandals as an accent. Light fabrics and bright colors create a cool, radiant summer mood.',
      mustHaves: [
        { icon: '👕', label: 'Mint linen shirt' },
        { icon: '🩳', label: 'White shorts' },
        { icon: '👡', label: 'Salmon sandals' },
      ],
      colors: [
        { name: 'Mint', hex: '#98FF98' },
        { name: 'White', hex: '#FFFFFF' },
        { name: 'Salmon', hex: '#FA8072' },
      ],
    },
    fall: {
      title: 'Warm Fall Casual',
      description: 'Pair a camel cardigan with cream pants and finish with beige loafers. The key is to use warm fall colors while keeping the brightness of Light Spring.',
      mustHaves: [
        { icon: '🧥', label: 'Camel cardigan' },
        { icon: '👖', label: 'Cream pants' },
        { icon: '👞', label: 'Beige loafers' },
      ],
      colors: [
        { name: 'Camel', hex: '#C19A6B' },
        { name: 'Cream', hex: '#FFFDD0' },
        { name: 'Beige', hex: '#F5F5DC' },
      ],
    },
    winter: {
      title: 'Elegant Winter Office Look',
      description: 'Pair an ivory turtleneck with a light gray coat and accent with gold earrings. Gold on a bright, warm base lets Light Spring elegance shine.',
      mustHaves: [
        { icon: '🧣', label: 'Ivory turtleneck' },
        { icon: '🧥', label: 'Light gray coat' },
        { icon: '💎', label: 'Gold earrings' },
      ],
      colors: [
        { name: 'Ivory', hex: '#FFFFF0' },
        { name: 'Light Gray', hex: '#D3D3D3' },
        { name: 'Gold', hex: '#FFD700' },
      ],
    },
  },
  celebrities: [
    {
      name: 'IU',
      profession: 'Singer & actress',
      similarity: 'The same Light Spring tone as you, Emma. You share a warm, bright yellow undertone.',
      iconicLook: 'Coral makeup, light brown hair and pastel outfits',
      signatureColors: ['#FFB347', '#F4A7B9', '#FFDAB9'],
    },
    {
      name: 'Park Bo-young',
      profession: 'Actress',
      similarity: 'A clear, bright Light Spring feel with a similar natural softness.',
      iconicLook: 'Natural makeup and warm beige outfits',
      signatureColors: ['#FFDAB9', '#F5DEB3', '#FFB347'],
    },
  ],
  customAdvice: undefined,
};

export const SAMPLE_PDF_DATA = {
  reportData: SAMPLE_REPORT_DATA,
  sessionId: 'preview-sample-001',
  customerName: 'Emma',
  createdAt: '2026-05-14',
};
