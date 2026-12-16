import type { Question } from '@/types';

// 영어판(2026-12-16): 문구 영어화 + Q4 눈동자·Q5 머리색에 영어권 선택지 추가
// (blue_gray·green_hazel / ash_blonde·golden_blonde·red_auburn). 점수는 lib/colorLogic.ts.
export const QUESTIONS: Question[] = [
  {
    id: 1,
    category: '피부',
    multiSelect: false,
    question: 'What happens when you spend a long time in the summer sun?',
    options: [
      { label: 'I turn red quickly, then go back to pale',  value: 'burn_red' },
      { label: 'I tan deeply and it lasts a long time',     value: 'tan_dark' },
      { label: 'I get a little red, then slowly tan',       value: 'gradual_tan' },
      { label: 'Hardly any change',                         value: 'no_change' },
      { label: 'Not sure',                                  value: 'unknown' },
    ],
  },
  {
    id: 2,
    category: '피부',
    multiSelect: false,
    question: 'What color are the veins on the inside of your wrist?',
    options: [
      { label: 'Mostly blue or purple',            value: 'blue_purple' },
      { label: 'Mostly green',                     value: 'green' },
      { label: 'A mix of blue and green',          value: 'mix' },
      { label: 'They look different in different light', value: 'varies' },
      { label: 'Not sure',                         value: 'unknown' },
    ],
  },
  {
    id: 3,
    category: '피부',
    multiSelect: true,
    question: 'Any everyday skin concerns? (Pick all that apply)',
    options: [
      { label: 'Redness or flushing',               value: 'redness' },
      { label: 'Dull or yellowish',                 value: 'dull_yellow' },
      { label: 'Noticeable dark circles',           value: 'dark_circles' },
      { label: 'No particular concerns',            value: 'none' },
      { label: 'Not sure',                          value: 'unknown' },
    ],
  },
  {
    id: 4,
    category: '눈',
    multiSelect: false,
    question: 'Which best describes your eye color?',
    options: [
      { label: 'Very dark brown or black, with a crisp outer ring', value: 'black_sharp' },
      { label: 'Dark brown, with a faint outer ring',  value: 'dark_brown' },
      { label: 'Light brown, soft edges',              value: 'light_brown' },
      { label: 'Amber, golden brown, or olive',        value: 'golden_olive' },
      { label: 'Green or hazel',                       value: 'green_hazel' },
      { label: 'Blue or gray',                         value: 'blue_gray' },
      { label: 'Not sure',                             value: 'unknown' },
    ],
  },
  {
    id: 5,
    category: '머리',
    multiSelect: false,
    question: 'What is your natural hair color (no dye)?',
    options: [
      { label: 'Blue-black, very deep black',     value: 'blue_black' },
      { label: 'Natural black',                   value: 'natural_black' },
      { label: 'Black with a hint of brown',      value: 'brown_black' },
      { label: 'Medium or light brown',           value: 'brown_light' },
      { label: 'Golden or honey blonde',          value: 'golden_blonde' },
      { label: 'Ash or platinum blonde',          value: 'ash_blonde' },
      { label: 'Red or auburn',                   value: 'red_auburn' },
      { label: 'Not sure',                        value: 'unknown' },
    ],
  },
  {
    id: 6,
    category: '스타일링',
    multiSelect: false,
    question: 'Gold or silver: which looks better against your skin?',
    options: [
      { label: 'Gold, definitely',          value: 'gold' },
      { label: 'Silver, definitely',        value: 'silver' },
      { label: 'About the same',            value: 'both' },
      { label: "I don't wear much jewelry", value: 'no_jewelry' },
      { label: 'Not sure',                  value: 'unknown' },
    ],
  },
  {
    id: 7,
    category: '스타일링',
    multiSelect: false,
    question: 'Which group of colors has felt most natural on you?',
    options: [
      { label: 'Warm (coral, orange, camel, mustard)',       value: 'warm_colors' },
      { label: 'Cool (lavender, rose, mint, icy pink)',      value: 'cool_colors' },
      { label: 'Deep (burgundy, navy, olive, chocolate)',    value: 'deep_colors' },
      { label: 'Bright and vivid (red, royal blue, emerald)', value: 'bright_vivid' },
      { label: 'Not sure',                                   value: 'unknown' },
    ],
  },
  {
    id: 8,
    category: '스타일링',
    multiSelect: false,
    question: 'Which foundation shades usually match you?',
    options: [
      { label: 'Pink or rosy shades',       value: 'pink_rose' },
      { label: 'Yellow or beige shades',    value: 'yellow_beige' },
      { label: 'Neutral shades',            value: 'neutral' },
      { label: "I don't wear foundation",   value: 'no_foundation' },
      { label: 'Not sure',                  value: 'unknown' },
    ],
  },
  {
    id: 9,
    category: '고민',
    multiSelect: true,
    question: 'When choosing clothes or makeup colors, do any of these sound familiar? (Pick all that apply)',
    options: [
      { label: 'It looks great on others, just not on me',  value: 'looks_bad' },
      { label: 'I always end up with black, white, and gray', value: 'achromatic_only' },
      { label: 'Some colors make my face look washed out or "floating"', value: 'looks_floating' },
      { label: "I can't pull off trend colors",             value: 'cant_pull_trend' },
      { label: 'Not sure',                                  value: 'unknown' },
    ],
  },
  {
    id: 10,
    category: '고민',
    multiSelect: true,
    question: 'How do people usually describe your look? (Pick all that apply)',
    options: [
      { label: 'Soft, sweet, delicate',     value: 'pure_soft' },
      { label: 'Chic, polished, urban',     value: 'chic_urban' },
      { label: 'Warm, friendly, approachable', value: 'warm_friendly' },
      { label: 'Striking, bold, unique',    value: 'strong_unique' },
      { label: 'Not sure',                  value: 'unknown' },
    ],
  },
];

export const TOTAL_QUESTIONS = QUESTIONS.length; // 10
