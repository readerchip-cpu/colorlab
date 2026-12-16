import type { PersonalColorType } from '@/types';

export const TYPE_INTRO: Record<PersonalColorType, {
  summary: string;
  characteristics: [string, string, string];
  bestFor: string;
  keyFinding: string;
}> = {
  '봄 라이트': {
    summary: 'Light Spring — a soft, warm light tone with a yellow undertone',
    characteristics: ['Warm coloring with a yellow undertone (Warm Hue)', 'Bright, high lightness (High Value)', 'Soft, clean color (Soft Chroma · Clear)'],
    bestFor: 'Brings out a fresh, radiant look and a soft, gentle charm.',
    keyFinding: 'You are a clear, light type with a yellow undertone.',
  },
  '봄 브라이트': {
    summary: 'Bright Spring — a vivid, warm bright tone with a yellow-orange undertone',
    characteristics: ['Lively coloring with a yellow-orange undertone (Warm Vivid Hue)', 'Bright, high chroma (Bright Chroma)', 'Clear and luminous (Clear · Light)'],
    bestFor: 'Shows off a lively look and vibrant energy.',
    keyFinding: 'You are a vivid, clear Bright type with a yellow-orange undertone.',
  },
  '여름 라이트': {
    summary: 'Light Summer — a calm, clear light tone with a cool pink undertone',
    characteristics: ['Calm coloring with a cool pink undertone (Cool Hue)', 'Light, soft, high lightness (Light · Clear Value)', 'Delicate, cool and clear (Cool · Clear)'],
    bestFor: 'Brings out a fresh, airy look and quiet elegance.',
    keyFinding: 'You are a clear, soft light type with a cool pink undertone.',
  },
  '여름 뮤트': {
    summary: 'Muted Summer — a calm, refined muted tone with a cool pink undertone',
    characteristics: ['Soft coloring with a cool pink undertone (Cool Muted Hue)', 'Medium lightness with a calm feel (Medium Value)', 'Low chroma with a grown-up softness (Muted · Soft)'],
    bestFor: 'Completes a polished, calm and sophisticated look.',
    keyFinding: 'You are a soft, calm Muted type with a cool undertone.',
  },
  '가을 뮤트': {
    summary: 'Muted Autumn — a warm, natural earthy muted tone with a yellow undertone',
    characteristics: ['Deep, warm coloring with a yellow undertone (Warm Earth Hue)', 'Medium lightness with a grounded feel (Medium Value)', 'Low chroma, natural earth tones (Muted · Warm)'],
    bestFor: 'Shows off a warm, natural beauty and mature charm.',
    keyFinding: 'You are a warm, natural Muted earth-tone type with a yellow undertone.',
  },
  '가을 딥': {
    summary: 'Deep Autumn — a rich, intense deep earth tone with a yellow-red undertone',
    characteristics: ['Deep, intense coloring with a yellow-red undertone (Deep Warm Hue)', 'Low lightness with a rich feel (Deep Value)', 'Medium chroma, rich earthy quality (Muted · Deep Warm)'],
    bestFor: 'Brings out a rich, strong presence and standout confidence.',
    keyFinding: 'You are a deep, intense Deep earth type with a yellow-red undertone.',
  },
  '겨울 브라이트': {
    summary: 'Bright Winter — a vivid, polished bright tone with a cool undertone',
    characteristics: ['Vivid coloring with a cool pink-blue undertone (Cool Vivid Hue)', 'Medium lightness with crisp definition (Medium · Clear Value)', 'High chroma, clear and vivid (Bright · Clear)'],
    bestFor: 'Completes a crisp, striking look with polished urban style.',
    keyFinding: 'You are a vivid, clear Bright type with a cool undertone.',
  },
  '겨울 딥': {
    summary: 'Deep Winter — a deep, intense dark tone with a cool undertone',
    characteristics: ['Deep coloring with a cool blue-red undertone (Cool Dark Hue)', 'Low lightness with a striking feel (Deep · Dark Value)', 'Medium chroma, mysterious deep tones (Muted · Deep Cool)'],
    bestFor: 'Brings out a deep, mysterious confidence and strong presence.',
    keyFinding: 'You are a deep, mysterious Deep type with a cool undertone.',
  },
};
