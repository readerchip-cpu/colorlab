import type { PersonalColorType } from '@/types';

export interface MustHaveItem {
  icon: string;
  label: string;
}

export interface SeasonColorChip {
  name: string;
  hex: string;
}

export interface SeasonalLook {
  title: string;
  description: string;
  mustHaves: MustHaveItem[];
  colors: SeasonColorChip[];
}

export interface SeasonalStyling {
  spring: SeasonalLook;
  summer: SeasonalLook;
  autumn: SeasonalLook;
  winter: SeasonalLook;
}

export const seasonalStylingDatabase: Record<PersonalColorType, SeasonalStyling> = {
  '봄 라이트': {
    spring: {
      title: 'Fresh Spring Date Look',
      description: 'Pair a peach chiffon blouse with ivory slacks. Add gold accessories for warmth and you bring out the clear, radiant glow of Light Spring.',
      mustHaves: [
        { icon: '👜', label: 'Beige tote bag' },
        { icon: '👟', label: 'White sneakers' },
        { icon: '💄', label: 'Coral lip' },
      ],
      colors: [
        { name: 'Peach', hex: '#FFDAB9' },
        { name: 'Ivory', hex: '#FFFFF0' },
        { name: 'Light Camel', hex: '#C8A882' },
      ],
    },
    summer: {
      title: 'Breezy Vacation Look',
      description: 'Keep it cool with a mint linen shirt and white wide-leg shorts. Salmon sandals add an accent that ties the Light Spring look together.',
      mustHaves: [
        { icon: '🕶', label: 'Gold sunglasses' },
        { icon: '👜', label: 'Rattan bag' },
        { icon: '💄', label: 'Salmon lip' },
      ],
      colors: [
        { name: 'Mint', hex: '#98D8C8' },
        { name: 'White', hex: '#FFF8F0' },
        { name: 'Salmon', hex: '#FF8C69' },
      ],
    },
    autumn: {
      title: 'Natural Everyday Look',
      description: 'Pair a camel cardigan with cream pants and finish with beige loafers. A warm, earthy fall style that looks smart yet soft.',
      mustHaves: [
        { icon: '🎩', label: 'Beige beret' },
        { icon: '👜', label: 'Brown leather bag' },
        { icon: '💄', label: 'Camel nude lip' },
      ],
      colors: [
        { name: 'Camel', hex: '#C8A882' },
        { name: 'Cream', hex: '#FDEBD0' },
        { name: 'Beige', hex: '#D4A574' },
      ],
    },
    winter: {
      title: 'Polished Modern Look',
      description: 'Layer a light gray coat over an ivory turtleneck. Gold earrings warm up the cool palette and add Light Spring elegance.',
      mustHaves: [
        { icon: '🧣', label: 'Camel scarf' },
        { icon: '🥾', label: 'Brown boots' },
        { icon: '✨', label: 'Gold earrings' },
      ],
      colors: [
        { name: 'Ivory', hex: '#FFFFF0' },
        { name: 'Light Gray', hex: '#D3D3D3' },
        { name: 'Gold', hex: '#C89010' },
      ],
    },
  },

  '봄 브라이트': {
    spring: {
      title: 'Lively Picnic Look',
      description: 'Show off spring energy with a fresh coral top and white denim. Gold sneakers and an orange scarf let your Bright Spring vibrancy shine.',
      mustHaves: [
        { icon: '🌺', label: 'Orange scarf' },
        { icon: '👟', label: 'Gold sneakers' },
        { icon: '💄', label: 'Coral red lip' },
      ],
      colors: [
        { name: 'Coral', hex: '#FF6F61' },
        { name: 'White', hex: '#FFFFFF' },
        { name: 'Gold', hex: '#FFD700' },
      ],
    },
    summer: {
      title: 'Vivid Beach Look',
      description: 'Create bold summer contrast with a yellow dress and turquoise accessories. Bright Springs can wear saturated colors with confidence all summer.',
      mustHaves: [
        { icon: '🕶', label: 'Tinted sunglasses' },
        { icon: '👜', label: 'Yellow bucket bag' },
        { icon: '💄', label: 'Orange lip' },
      ],
      colors: [
        { name: 'Yellow', hex: '#FFD700' },
        { name: 'Turquoise', hex: '#40E0D0' },
        { name: 'White', hex: '#FFFFFF' },
      ],
    },
    autumn: {
      title: 'Colorful Fall Casual',
      description: 'Layer warm tones for fall: an orange top and camel pants under a mustard jacket. Saturated combinations keep your Bright Spring energy going into fall.',
      mustHaves: [
        { icon: '🎩', label: 'Mustard beret' },
        { icon: '👜', label: 'Camel tote bag' },
        { icon: '💄', label: 'Orange-brown lip' },
      ],
      colors: [
        { name: 'Mustard', hex: '#FFD700' },
        { name: 'Orange', hex: '#FFA500' },
        { name: 'Camel', hex: '#C8A882' },
      ],
    },
    winter: {
      title: 'Red Accent Holiday Look',
      description: 'Finish your holiday party look with the crisp contrast of a red coat and an ivory turtleneck. A gold belt keeps Bright Spring sparkle alive in winter.',
      mustHaves: [
        { icon: '👑', label: 'Gold headband' },
        { icon: '👜', label: 'Black clutch' },
        { icon: '💄', label: 'Red lip' },
      ],
      colors: [
        { name: 'Red', hex: '#FF6F61' },
        { name: 'Ivory', hex: '#FFF0DC' },
        { name: 'Gold', hex: '#FFD700' },
      ],
    },
  },

  '여름 라이트': {
    spring: {
      title: 'Romantic Garden Look',
      description: 'Set a spring garden-party mood with a lavender blouse and a white skirt. Silver flats add cool elegance and complete the soft Light Summer look.',
      mustHaves: [
        { icon: '🌸', label: 'Floral hair pin' },
        { icon: '👛', label: 'White mini bag' },
        { icon: '💄', label: 'Rose mauve lip' },
      ],
      colors: [
        { name: 'Lavender', hex: '#C9B1D3' },
        { name: 'White', hex: '#FFFFFF' },
        { name: 'Silver', hex: '#C0C0C0' },
      ],
    },
    summer: {
      title: 'Pastel Beach Look',
      description: 'Create gentle contrast with a soft blue linen top and powder pink accessories. The cool, feminine Light Summer vibe shines at the beach.',
      mustHaves: [
        { icon: '🕶', label: 'Silver sunglasses' },
        { icon: '👜', label: 'Powder pink tote' },
        { icon: '💄', label: 'Soft pink lip' },
      ],
      colors: [
        { name: 'Soft Blue', hex: '#B0C4DE' },
        { name: 'Powder Pink', hex: '#F0E6EF' },
        { name: 'White', hex: '#FFF5EE' },
      ],
    },
    autumn: {
      title: 'Soft Layering Look',
      description: 'Try cool fall layering with a rose gray knit and deep burgundy pants. A Light Summer fall style that is both cozy and elegant.',
      mustHaves: [
        { icon: '🧣', label: 'Light gray scarf' },
        { icon: '👜', label: 'Burgundy shoulder bag' },
        { icon: '💄', label: 'Mauve lip' },
      ],
      colors: [
        { name: 'Rose Gray', hex: '#C4A0A0' },
        { name: 'Burgundy', hex: '#800020' },
        { name: 'Light Gray', hex: '#E8E8E8' },
      ],
    },
    winter: {
      title: 'Silver Mood Winter Look',
      description: 'Go for a cool winter pairing of a silvery white coat and a light blue turtleneck. A lavender scarf finishes the icy look with elegance.',
      mustHaves: [
        { icon: '🧣', label: 'Lavender scarf' },
        { icon: '🥾', label: 'Silver ankle boots' },
        { icon: '💄', label: 'Rose pink lip' },
      ],
      colors: [
        { name: 'Silvery White', hex: '#E8E8E8' },
        { name: 'Light Blue', hex: '#B0C4DE' },
        { name: 'Lavender', hex: '#C9B1D3' },
      ],
    },
  },

  '여름 뮤트': {
    spring: {
      title: 'Sophisticated Office Look',
      description: 'A polished spring office look with a muted lavender blouse and gray slacks. Tonal layering shows off Muted Summer urban elegance.',
      mustHaves: [
        { icon: '👜', label: 'Structured gray bag' },
        { icon: '👠', label: 'Light gray pumps' },
        { icon: '💄', label: 'Mauve lip' },
      ],
      colors: [
        { name: 'Muted Lavender', hex: '#B8A8C8' },
        { name: 'Gray', hex: '#A0B4C8' },
        { name: 'Soft White', hex: '#F0E8F0' },
      ],
    },
    summer: {
      title: 'Minimal Resort Look',
      description: 'Express a soft summer mood with a gray-blue linen shirt and a rose skirt. Understated pairings keep Muted Summer polish all season.',
      mustHaves: [
        { icon: '🕶', label: 'Silver sunglasses' },
        { icon: '👜', label: 'Muted green rattan bag' },
        { icon: '💄', label: 'Muted rose lip' },
      ],
      colors: [
        { name: 'Gray Blue', hex: '#A0B4C8' },
        { name: 'Muted Rose', hex: '#C4A0A0' },
        { name: 'Soft Ivory', hex: '#E8E8E8' },
      ],
    },
    autumn: {
      title: 'Moody Layering Look',
      description: 'Build rich fall layers with a charcoal knit, rose gray pants and a burgundy scarf. Muted layers take Muted Summer sophistication up a notch.',
      mustHaves: [
        { icon: '🧣', label: 'Burgundy cashmere scarf' },
        { icon: '👜', label: 'Dark brown bag' },
        { icon: '💄', label: 'Muted berry lip' },
      ],
      colors: [
        { name: 'Charcoal', hex: '#9EB8B8' },
        { name: 'Rose Gray', hex: '#C8B8B8' },
        { name: 'Burgundy', hex: '#800020' },
      ],
    },
    winter: {
      title: 'Deep Chic Modern Look',
      description: 'A chic winter look built on the contrast of a deep navy coat and a muted pink top. Silver accessories pull the Muted Summer look together.',
      mustHaves: [
        { icon: '💍', label: 'Stacked silver rings' },
        { icon: '👜', label: 'Structured navy bag' },
        { icon: '💄', label: 'Burgundy lip' },
      ],
      colors: [
        { name: 'Deep Navy', hex: '#2C3E50' },
        { name: 'Muted Pink', hex: '#D8CCC8' },
        { name: 'Silver', hex: '#C0C0C0' },
      ],
    },
  },

  '가을 뮤트': {
    spring: {
      title: 'Earth-Tone Spring Natural Look',
      description: 'A natural earth-tone combo: beige jacket, white top and camel pants. A style that lets Muted Autumn warmth stand out in spring.',
      mustHaves: [
        { icon: '🌿', label: 'Beige slingbacks' },
        { icon: '👜', label: 'Camel tote bag' },
        { icon: '💄', label: 'Nude beige lip' },
      ],
      colors: [
        { name: 'Beige', hex: '#D4A574' },
        { name: 'White', hex: '#FDEBD0' },
        { name: 'Camel', hex: '#C8A882' },
      ],
    },
    summer: {
      title: 'Natural Eco Summer Look',
      description: 'An outdoorsy pairing of an olive linen shirt and khaki shorts. A natural look that keeps Muted Autumn earth tones polished in summer.',
      mustHaves: [
        { icon: '🕶', label: 'Beige sunglasses' },
        { icon: '👜', label: 'Olive canvas bag' },
        { icon: '💄', label: 'Terracotta lip' },
      ],
      colors: [
        { name: 'Olive', hex: '#8B6914' },
        { name: 'Khaki', hex: '#9A7B5A' },
        { name: 'Sand Beige', hex: '#D4A574' },
      ],
    },
    autumn: {
      title: 'Signature Fall Look',
      description: 'The perfect fall trio: terracotta knit, mustard skirt and brown boots. Fall is Muted Autumn season, so lean into earth-tone layers.',
      mustHaves: [
        { icon: '🎩', label: 'Khaki beret' },
        { icon: '👜', label: 'Brown bucket bag' },
        { icon: '💄', label: 'Terracotta lip' },
      ],
      colors: [
        { name: 'Terracotta', hex: '#A0785A' },
        { name: 'Mustard', hex: '#C4A87A' },
        { name: 'Brown', hex: '#8B7355' },
      ],
    },
    winter: {
      title: 'Classic Wool Coat Look',
      description: 'A grown-up winter look: camel wool coat, burgundy turtleneck and dark brown pants. Earth-tone layers make a warm, refined Muted Autumn winter style.',
      mustHaves: [
        { icon: '🧣', label: 'Burgundy scarf' },
        { icon: '🥾', label: 'Dark brown boots' },
        { icon: '💄', label: 'Terracotta lip' },
      ],
      colors: [
        { name: 'Camel', hex: '#C8A882' },
        { name: 'Burgundy', hex: '#800020' },
        { name: 'Dark Brown', hex: '#4A3728' },
      ],
    },
  },

  '가을 딥': {
    spring: {
      title: 'Dark Chic Spring Look',
      description: 'A rich spring style: burgundy jacket, camel top and dark brown pants. Deep Autumns can show confidence with deep colors even in spring.',
      mustHaves: [
        { icon: '💍', label: 'Gold jewelry' },
        { icon: '👜', label: 'Dark brown leather bag' },
        { icon: '💄', label: 'Brick red lip' },
      ],
      colors: [
        { name: 'Burgundy', hex: '#800020' },
        { name: 'Camel', hex: '#C8A882' },
        { name: 'Dark Brown', hex: '#4A3728' },
      ],
    },
    summer: {
      title: 'Earth Power Summer Look',
      description: 'A strong summer style with a dark olive shirt and khaki pants. A natural Deep Autumn summer look with plenty of presence and no flash.',
      mustHaves: [
        { icon: '🕶', label: 'Dark-frame sunglasses' },
        { icon: '👜', label: 'Brown leather tote' },
        { icon: '💄', label: 'Terracotta lip' },
      ],
      colors: [
        { name: 'Dark Olive', hex: '#556B2F' },
        { name: 'Khaki', hex: '#6B3A2A' },
        { name: 'Dark Brown', hex: '#4A3728' },
      ],
    },
    autumn: {
      title: 'Rich Statement Fall Look',
      description: 'Peak fall: a deep brown coat, espresso turtleneck and leather boots. Fall is Deep Autumn season, so layer rich colors to complete the look.',
      mustHaves: [
        { icon: '⌚', label: 'Gold metal watch' },
        { icon: '🥾', label: 'Leather Chelsea boots' },
        { icon: '💄', label: 'Deep brick lip' },
      ],
      colors: [
        { name: 'Espresso', hex: '#3C1810' },
        { name: 'Dark Brown', hex: '#4A3728' },
        { name: 'Deep Olive', hex: '#556B2F' },
      ],
    },
    winter: {
      title: 'Dark Luxe Winter Look',
      description: 'A luxe winter look: dark burgundy wool coat, black top and gold accessories. Dark colors against gold complete the Deep Autumn statement.',
      mustHaves: [
        { icon: '💍', label: 'Layered gold necklaces' },
        { icon: '👜', label: 'Black leather clutch' },
        { icon: '💄', label: 'Burgundy lip' },
      ],
      colors: [
        { name: 'Burgundy', hex: '#800020' },
        { name: 'Black', hex: '#1A1A1A' },
        { name: 'Deep Gold', hex: '#8B6914' },
      ],
    },
  },

  '겨울 브라이트': {
    spring: {
      title: 'High-Contrast Spring Look',
      description: 'A bold spring style: white blouse, navy pants and a red statement bag. Bright Winters keep a strong look in spring with crisp color contrast.',
      mustHaves: [
        { icon: '👜', label: 'Red statement bag' },
        { icon: '👟', label: 'White sneakers' },
        { icon: '💄', label: 'Red lip' },
      ],
      colors: [
        { name: 'White', hex: '#FFFFFF' },
        { name: 'Navy', hex: '#001F5B' },
        { name: 'Red', hex: '#CC0000' },
      ],
    },
    summer: {
      title: 'Classic Nautical Look',
      description: 'A classic nautical look with blue and white stripes and white shorts. Bright Winter love of crisp color is perfect for nautical style.',
      mustHaves: [
        { icon: '🕶', label: 'Black sunglasses' },
        { icon: '👜', label: 'White crossbody bag' },
        { icon: '💄', label: 'Coral red lip' },
      ],
      colors: [
        { name: 'Royal Blue', hex: '#0000CD' },
        { name: 'White', hex: '#FFFFFF' },
        { name: 'Red', hex: '#CC0000' },
      ],
    },
    autumn: {
      title: 'Black & Red Power Look',
      description: 'A powerful fall look: black coat, red top and silver accessories. The high contrast Bright Winters love stands out most in fall.',
      mustHaves: [
        { icon: '💍', label: 'Silver earrings' },
        { icon: '👜', label: 'Black leather bag' },
        { icon: '💄', label: 'True red lip' },
      ],
      colors: [
        { name: 'Black', hex: '#111111' },
        { name: 'Red', hex: '#CC0000' },
        { name: 'Silver', hex: '#C0C0C0' },
      ],
    },
    winter: {
      title: 'Iconic Monochrome Winter Look',
      description: 'A dramatic winter look: pure white coat, black turtleneck and violet scarf. Maximum contrast for maximum Bright Winter impact.',
      mustHaves: [
        { icon: '🧣', label: 'Violet scarf' },
        { icon: '👜', label: 'Structured black bag' },
        { icon: '💄', label: 'Berry purple lip' },
      ],
      colors: [
        { name: 'Pure White', hex: '#FFFFFF' },
        { name: 'True Black', hex: '#111111' },
        { name: 'Violet', hex: '#9400D3' },
      ],
    },
  },

  '겨울 딥': {
    spring: {
      title: 'Dark Elegance Spring Look',
      description: 'A classic spring style: navy blazer, white top and black pants. Deep Winters keep a luxe presence in spring with dark base colors.',
      mustHaves: [
        { icon: '💍', label: 'Silver pin' },
        { icon: '👜', label: 'Black leather bag' },
        { icon: '💄', label: 'Deep rose lip' },
      ],
      colors: [
        { name: 'Dark Navy', hex: '#003366' },
        { name: 'White', hex: '#FFFFFF' },
        { name: 'Black', hex: '#1A1A1A' },
      ],
    },
    summer: {
      title: 'Deep-Color Chic Resort Look',
      description: 'A striking summer look with a deep burgundy shirt and black pants. Deep tones instead of brights keep Deep Winter presence all summer.',
      mustHaves: [
        { icon: '🕶', label: 'Black sunglasses' },
        { icon: '👜', label: 'Dark leather tote' },
        { icon: '💄', label: 'Burgundy lip' },
      ],
      colors: [
        { name: 'Burgundy', hex: '#800020' },
        { name: 'Black', hex: '#1A1A1A' },
        { name: 'Deep Teal', hex: '#006060' },
      ],
    },
    autumn: {
      title: 'Midnight Fall Look',
      description: 'Rich layering with a black coat, burgundy turtleneck and dark navy pants. Deep Winter dark palette is a perfect match for fall.',
      mustHaves: [
        { icon: '🥾', label: 'Black leather boots' },
        { icon: '👜', label: 'Deep burgundy bag' },
        { icon: '💄', label: 'Plum lip' },
      ],
      colors: [
        { name: 'Black', hex: '#1A1A1A' },
        { name: 'Burgundy', hex: '#800020' },
        { name: 'Dark Navy', hex: '#003366' },
      ],
    },
    winter: {
      title: 'Dark Luxe Statement Look',
      description: 'Show Deep Winter at its peak with a midnight navy coat, black top and silver accessories. A winter look where silver shines against dark tones.',
      mustHaves: [
        { icon: '💍', label: 'Layered silver jewelry' },
        { icon: '🥾', label: 'Black Chelsea boots' },
        { icon: '💄', label: 'Deep burgundy lip' },
      ],
      colors: [
        { name: 'Midnight Navy', hex: '#2C3E50' },
        { name: 'Black', hex: '#1A1A1A' },
        { name: 'Deep Teal', hex: '#006060' },
      ],
    },
  },
};
