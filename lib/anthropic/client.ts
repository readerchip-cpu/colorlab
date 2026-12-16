import Anthropic from '@anthropic-ai/sdk';
import type { PersonalColorType, TestAnswers } from '@/types';
import { getProductsByType, type CosmeticProduct } from '@/lib/data/cosmetics';
import { getCelebritiesByType } from '@/lib/data/celebrities';
import { TYPE_EN } from '@/lib/colorData';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// 모델 비교용: .env.local 에 ANTHROPIC_MODEL=claude-sonnet-5-5 를 넣으면 바뀐다. 없으면 Opus 5.5.
const MODEL = process.env.ANTHROPIC_MODEL || 'claude-opus-5-5';

// 안전 분류기가 거절하면 같은 호출 안에서 서버가 대체 모델로 다시 돌린다(거절 유형별 자동 선택).
// 체인 전체가 거절하면 stop_reason 이 'refusal' 로 남는다 → extractText 에서 에러 처리.
const FALLBACK = {
  betas: ['server-side-fallback-2026-07-01'] as Anthropic.Beta.AnthropicBeta[],
  fallbacks: 'default' as const,
};

// Opus 5.5 는 thinking 이 항상 켜져 있어 응답 앞에 thinking 블록이 올 수 있다.
// content[0] 대신 text 블록만 모아서 읽는다.
function extractText(response: Anthropic.Beta.BetaMessage, label: string): string {
  if (response.stop_reason === 'refusal') {
    console.error(`[Claude/${label}] refusal:`, response.stop_details);
    throw new Error('The analysis could not be generated for this request.');
  }
  return response.content
    .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === 'text')
    .map((b) => b.text)
    .join('')
    .trim();
}

// ── 내부 응답 코드 → 영어 레이블 (영어판 2026-12-16) ─────────

const ANSWER_LABELS: Record<string, string> = {
  burn_red: 'turns red quickly, then back to pale',
  tan_dark: 'tans deeply, tan lasts',
  gradual_tan: 'slightly red, then tans gradually',
  no_change: 'hardly any change',
  blue_purple: 'mostly blue/purple',
  green: 'mostly green',
  mix: 'mix of blue and green',
  varies: 'looks different by light',
  redness: 'redness/flushing',
  dull_yellow: 'dull, yellowish',
  dark_circles: 'noticeable dark circles',
  none: 'no particular skin concerns',
  black_sharp: 'very dark brown/black, crisp limbal ring',
  dark_brown: 'dark brown, faint ring',
  light_brown: 'light brown, soft edges',
  golden_olive: 'amber/golden brown/olive',
  green_hazel: 'green or hazel',
  blue_gray: 'blue or gray',
  blue_black: 'blue-black, very deep black',
  natural_black: 'natural black',
  brown_black: 'black with a hint of brown',
  brown_light: 'medium or light brown',
  golden_blonde: 'golden/honey blonde',
  ash_blonde: 'ash/platinum blonde',
  red_auburn: 'red/auburn',
  gold: 'gold suits better',
  silver: 'silver suits better',
  both: 'gold and silver about the same',
  no_jewelry: "doesn't wear much jewelry",
  warm_colors: 'warm colors (coral, orange, camel, mustard)',
  cool_colors: 'cool colors (lavender, rose, mint, icy pink)',
  deep_colors: 'deep colors (burgundy, navy, olive, chocolate)',
  bright_vivid: 'bright vivid colors (red, royal blue, emerald)',
  pink_rose: 'pink/rose shades',
  yellow_beige: 'yellow/beige shades',
  neutral: 'neutral shades',
  neutral_shade: 'neutral shades',
  no_foundation: "doesn't wear foundation",
  looks_bad: 'colors look great on others but not on me',
  achromatic_only: 'always picks black/white/gray',
  looks_floating: 'some colors make the face look washed out',
  cant_pull_trend: "can't pull off trend colors",
  pure_soft: 'described as soft, sweet, delicate',
  chic_urban: 'described as chic, polished, urban',
  warm_friendly: 'described as warm, friendly',
  strong_unique: 'described as striking, bold',
  unknown: 'not sure',
};

const Q_KEYS = ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8', 'Q9', 'Q10'] as const;
const Q_NAMES = [
  'Q1 sun reaction', 'Q2 wrist veins', 'Q3 skin concerns', 'Q4 eye color',
  'Q5 natural hair color', 'Q6 jewelry', 'Q7 colors that feel natural', 'Q8 foundation shade',
  'Q9 color struggles', 'Q10 how others describe them',
];

function formatAnswers(answers: TestAnswers): string {
  return Q_KEYS
    .map((key, i) => {
      const val = answers[key];
      const label = Array.isArray(val)
        ? val.map((v) => ANSWER_LABELS[v] ?? v).join(', ')
        : (ANSWER_LABELS[val as string] ?? val);
      return `${Q_NAMES[i]}: ${label}`;
    })
    .join('\n');
}

// ── 공통 시스템 프롬프트 (영어판) ──────────────────────────────
// 지어낸 자격(공인·경력 연수)은 넣지 않는다 — 미국 FTC 기준.

const ACADEMIC_SYSTEM = `You write personal color analysis reports in the Korean 8-season method
(Light/Bright Spring, Light/Muted Summer, Muted/Deep Autumn, Bright/Deep Winter).
You are an AI. Never claim credentials, years of experience, certifications, or that a human reviewed the result.

■ Color vocabulary to use accurately
1. The attributes of color
   - Hue: warm yellow-red vs cool pink-blue
   - Value: lightness — Light / Medium / Deep
   - Chroma: saturation — Bright / Muted / Soft
   - Clarity: clear vs muted (how clean or dusty a color looks)
2. Undertone (base)
   - Yellow Base (warm undertone), Pink Base (cool undertone), Neutral Base (both)
3. Tone words: Pale, Light, Bright, Vivid, Strong, Deep, Dark, Soft, Muted
4. Contrast level
   - High Contrast: big value difference between skin and eyes/hair
   - Medium Contrast / Low Contrast
5. Quadrant (Warm–Cool × Light–Deep)
   - Spring Light/Bright: Warm × Light
   - Summer Light/Muted: Cool × Light–Medium
   - Autumn Muted/Deep: Warm × Medium–Deep
   - Winter Bright/Deep: Cool × Medium–Deep

■ Writing style
- Explain a technical term briefly the first time, e.g. "value (how light or dark a color is)".
- Magazine color-column voice: expert but easy to read, warm, encouraging. Speak to the reader as "you".
- Respect every skin tone, ethnicity and age. Never imply any skin tone is better or worse.
- Ground claims in color theory; no medical or dermatological claims.
- Plain US English only. No Korean text in the output.
- If information is uncertain (no photo, many "not sure" answers), say so gently instead of sounding certain.`;

// ── 유명인 후보풀 (DB에서 동적 생성) ────────────────────────

function buildCelebrityPoolText(colorType: PersonalColorType): string {
  const pool = getCelebritiesByType(colorType);
  if (pool.length === 0) return '■ Celebrity pool: none available. Return an empty "celebrities" array.';
  const lines = pool
    .map(c => `  { "id": "${c.id}", "name": "${c.name}", "profession": "${c.profession}" }`)
    .join('\n');
  return `■ Celebrity pool (choose ONLY from this list; copy id, name, profession exactly):\n${lines}`;
}

// 사용자별 개인화 지침 (이름 포함 → 캐시 불가)
function buildPersonalizationInstructions(name: string): string {
  const n = name || 'there';
  return `■ Personalization — required

This report is written for "${n}".

Addressing:
- Use the name naturally now and then ("${n}, your…"); otherwise speak to "you". Don't overuse it.
- Talk to the reader directly in a warm tone, not like a textbook.
- Answer their own question (customAdvice) with extra empathy.

Celebrities:
- Use only people from the pool; output their id exactly.
- Pick 4–5, each with a short reason why they share this palette (tone, value, overall mood).
- These are style references only — never say the reader looks like them.
- signatureColors: 2–3 hex colors of tones that person often wears.

Photo (if provided):
- In personalIntro.photoImpression describe skin lightness and undertone, overall mood, and makeup styles that would suit.
- Reflect what you observed in the analysis data (quadrant, fourAttributes).
- Mention lighting limits if the photo looks warm/cool-cast, too dark, or overexposed.
- Refer to it as "In your photo, …".`;
}

// ── 1. 무료 결과 — 서사형 2~3문장 ────────────────────────────

export async function generateFreeResult(
  answers: TestAnswers,
  colorType: PersonalColorType,
): Promise<string> {
  const response = await anthropic.beta.messages.create({
    ...FALLBACK,
    model: MODEL,
    max_tokens: 2000, // thinking 토큰 포함 — 300 이면 thinking 만으로 잘릴 수 있다
    output_config: { effort: 'low' },
    system: [
      {
        type: 'text',
        text: ACADEMIC_SYSTEM,
        cache_control: { type: 'ephemeral' },
      },
    ] as Anthropic.TextBlockParam[],
    messages: [
      {
        role: 'user',
        content: `This person's personal color type is **${TYPE_EN[colorType]}**.

Quiz answers:
${formatAnswers(answers)}

Write a 2–3 sentence story-style description for them.

Requirements:
- Evoke a sense of recognition and discovery.
- Example tone: "The colors you picked weren't wrong. They just weren't yours."
- Under 300 characters.
- Plain text only (no title, markdown or quotation marks).`,
      },
    ],
  });

  return extractText(response, 'freeResult');
}

// ── 2. 유료 전체 리포트 — 7개 섹션 마크다운 (개선판) ─────────

export async function generateFullReport(
  answers: TestAnswers,
  colorType: PersonalColorType,
  imageBase64?: string,
  freeConcern?: string,
  imageMediaType: 'image/jpeg' | 'image/png' | 'image/webp' = 'image/jpeg',
): Promise<string> {
  const section7 = freeConcern
    ? `## [섹션 7] 당신의 고민에 대한 맞춤 답변
아래 고민을 참고하세요:
"${freeConcern}"

판단 기준:
- 퍼스널컬러·뷰티·패션·메이크업과 관련된 고민 → 전문가로서 학술 용어를 활용한 맞춤 조언 작성
- 관련 없는 고민 → 정확히 다음 문장만 출력: "해당 질문에는 답변이 불가합니다"`
    : '섹션 7은 작성하지 마세요.';

  const photoInstruction = imageBase64
    ? '\n첨부된 사진을 분석하여 피부 색상(Hue), 명도(Value), 채도(Chroma)를 파악하고 리포트에 반영하세요.'
    : '';

  const userText = `응답자 퍼스널컬러 타입: **${colorType}**${photoInstruction}

테스트 응답:
${formatAnswers(answers)}

아래 형식으로 퍼스널컬러 전문 리포트를 작성해주세요.
각 섹션은 반드시 ## [섹션 번호] 형태의 헤더로 구분하세요.
학술 용어(색의 4속성, 베이스 톤, 컨트라스트)를 적극 활용하고,
용어 첫 등장 시 괄호 안에 설명을 추가하세요.

## [섹션 1] 정밀 타입 분석
${colorType} 타입의 색상(Hue)·명도(Value)·채도(Chroma)·청탁(Clear/Mute) 특성.
피부·눈·머리색의 상관관계와 컨트라스트(Contrast) 레벨 분석.
4분면(Warm-Cool × Light-Deep) 상의 위치와 이 타입이 가진 고유한 매력.

## [섹션 2] 피해야 할 색상
어울리지 않는 색상과 그 이유를 색의 4속성 관점에서 설명.
구체적인 색상명과 피해야 하는 색채 이론적 근거 포함.

## [섹션 3] 메이크업 컬러 추천
립 컬러 3가지 이상 (색상명 + 톤 설명 + 추천 이유).
파운데이션 쉐이드 방향 (Yellow Base / Pink Base / Neutral Base 기준).
아이섀도우 컬러 추천 (명도·채도 기준으로 설명).

## [섹션 4] 헤어 컬러 추천
잘 어울리는 헤어 컬러 3가지 이상 (톤 설명 포함).
피해야 할 헤어 컬러와 그 이유.

## [섹션 5] 패션 컬러 가이드
베스트 컬러 팔레트 (메인·서브·포인트 컬러 구분).
코디 조합 팁 (컨트라스트 레벨 활용법 포함).

## [섹션 6] 시즌별 스타일링
봄·여름·가을·겨울 각 시즌에 맞는 컬러 스타일링 제안.
시즌별 색상 조합 예시 포함.

${section7}`;

  const userContent: Anthropic.MessageParam['content'] = imageBase64
    ? [
        {
          type: 'image',
          source: { type: 'base64', media_type: imageMediaType, data: imageBase64 },
        },
        { type: 'text', text: userText },
      ]
    : userText;

  // thinking 토큰까지 max_tokens 에 포함되므로 여유를 두고, 큰 max_tokens 는 스트리밍으로 받는다.
  const response = await anthropic.beta.messages.stream({
    ...FALLBACK,
    model: MODEL,
    max_tokens: 32000,
    output_config: { effort: 'medium' },
    system: [
      {
        type: 'text',
        text: ACADEMIC_SYSTEM,
        cache_control: { type: 'ephemeral' },
      },
    ] as Anthropic.TextBlockParam[],
    messages: [{ role: 'user', content: userContent }],
  }).finalMessage();

  if (response.stop_reason === 'max_tokens') {
    console.error(`[Claude/fullReport] ⚠️ 응답이 max_tokens 한계로 잘렸습니다 (output: ${response.usage?.output_tokens}tok)`);
    throw new Error('리포트가 토큰 한계로 잘렸습니다. max_tokens를 늘려주세요.');
  }

  const text = extractText(response, 'fullReport');

  // 필수 섹션 헤더 존재 여부 확인
  const requiredSections = ['[섹션 1]', '[섹션 2]', '[섹션 3]', '[섹션 4]', '[섹션 5]', '[섹션 6]'];
  const missingSections = requiredSections.filter(s => !text.includes(s));
  if (missingSections.length > 0) {
    console.error(`[Claude/fullReport] ⚠️ 누락된 섹션: ${missingSections.join(', ')} | 응답 길이: ${text.length}자`);
    throw new Error(`리포트 섹션 누락: ${missingSections.join(', ')}`);
  }

  return text;
}

// ── 3. 구조화 리포트 데이터 — PDF 컴포넌트용 JSON ────────────

export interface ReportColorItem {
  name: string;
  hex: string;
}

export interface WorstColorItem {
  name: string;
  hex: string;
  reason: string;
}

export interface ReportMakeupItem {
  name: string;
  hex: string;
  description: string;
}

export interface Celebrity {
  id: string;
  name: string;
  profession: string;
  signatureColors: string[];
  similarity: string;
  iconicLook: string;
}

export interface ReportData {
  meta: {
    typeName: string;
    typeNameKr: string;
    toneStrength?: string;
    analysisDate: string;
    reportId: string;
    customerName: string;
  };
  personalIntro: {
    greeting: string;
    colorTypeDescription: {
      summary: string;
      characteristics: string[];
      bestFor: string;
    };
    photoImpression: string;
    keyFinding: string;
  };
  celebrities: Celebrity[];
  analysis: {
    summary?: string;
    quadrant: {
      warmCool: number;  // 0: 매우 쿨, 100: 매우 웜
      lightDeep: number; // 0: 매우 라이트, 100: 매우 딥
    };
    fourAttributes: {
      hue: string;
      value: string;
      chroma: string;
      clarity: string;
    };
    base: string;
    contrast: string;
    keyInsight?: string;
  };
  palette: {
    best: ReportColorItem[];    // 8개
    worst: WorstColorItem[];    // 4개 (name, hex, reason 포함)
  };
  makeup: {
    lipstick:   CosmeticProduct[]; // 3개 — DB에서 주입
    foundation: CosmeticProduct[]; // 2개 — DB에서 주입
    eyeshadow:  CosmeticProduct[]; // 2개 — DB에서 주입
    blusher:    CosmeticProduct[]; // 2개 — DB에서 주입
    tips: string[];                // 4-5개 맞춤 팁 (Claude 생성)
  };
  hair: {
    recommended: Array<{ name: string; description: string }>;  // 3개
    avoid: Array<{ name: string; reason: string }>;             // 2개
  };
  fashion: {
    main: string[];
    sub: string[];
    accent: string[];
    tips: string[];
  };
  seasonalStyling: {
    spring: { title: string; description: string; mustHaves: Array<{ icon: string; label: string }>; colors: Array<{ name: string; hex: string }> };
    summer: { title: string; description: string; mustHaves: Array<{ icon: string; label: string }>; colors: Array<{ name: string; hex: string }> };
    fall:   { title: string; description: string; mustHaves: Array<{ icon: string; label: string }>; colors: Array<{ name: string; hex: string }> };
    winter: { title: string; description: string; mustHaves: Array<{ icon: string; label: string }>; colors: Array<{ name: string; hex: string }> };
  };
  customAdvice?: {
    answer: string;
    isRelated: boolean;
  };
}

export interface ReportImage {
  data: string; // base64
  mediaType: 'image/jpeg' | 'image/png' | 'image/webp';
}

export async function generateReportData(
  answers: TestAnswers,
  colorType: PersonalColorType,
  customerName: string | undefined,
  images: ReportImage[],
  freeConcern?: string,
): Promise<ReportData> {
  const today = new Date().toISOString().slice(0, 10);
  const reportId = `CL-${Date.now().toString(36).toUpperCase()}`;
  const name = customerName?.trim() || '';
  const typeEn = TYPE_EN[colorType];

  // ⭐ DB에서 실제 제품 사전 로드 — AI가 생성하지 않음
  const realProducts = {
    lipstick:   getProductsByType(colorType, 'lipstick',   3),
    foundation: getProductsByType(colorType, 'foundation', 2),
    eyeshadow:  getProductsByType(colorType, 'eyeshadow',  2),
    blusher:    getProductsByType(colorType, 'blusher',    2),
  };

  const photoInstruction = images.length > 1
    ? `${images.length} photos of the same person are attached (Photo 1 … Photo ${images.length}, in order), taken in different light.
Judge each photo ON ITS OWN first and fill "photoCheck.photos" (one entry per photo, in order). Do not copy one photo's answer to another: if the light changes the read, say so.
Then analyze the skin's hue, value, chroma and overall mood across all photos, and reflect it in personalIntro.photoImpression and the analysis data. Mention it in photoImpression if the photos disagree.`
    : images.length === 1
      ? `A photo is attached (Photo 1). Fill "photoCheck.photos" with one entry for it. Analyze the skin's hue, value, chroma and overall mood, and reflect it in personalIntro.photoImpression and the analysis data.`
      : 'No photo was provided. Base everything on the quiz answers and say so in personalIntro.photoImpression. "photoCheck.photos" must be [].';

  const customAdviceInstruction = freeConcern
    ? `Include the "customAdvice" field.
Their question: "${freeConcern}"
- If it's about personal color, beauty, fashion or makeup → isRelated: true, and write helpful advice in "answer".
- Otherwise → isRelated: false, answer: "Sorry, we can only answer questions about color, makeup and style."`
    : 'Omit the "customAdvice" field.';

  const who = name ? `${name}` : 'the reader';

  const prompt = `⚠️ Output rules (must follow):
1. Output pure JSON only. First character '{', last character '}'.
2. No markdown code fences, no explanations, no comments.
3. makeup.lipstick, foundation, eyeshadow and blusher must be empty arrays [].
4. celebrities: 4–5 people, each with signatureColors (2–3 hex).
5. It must parse with JSON.parse().
6. All text values in plain US English.

Reader: ${who} | Personal color type: ${typeEn}
${photoInstruction}
Quiz answers:
${formatAnswers(answers)}

${customAdviceInstruction}

Generate personal color analysis data that follows this JSON structure exactly.
Hex values must be real '#RRGGBB' codes. Color names in English (e.g. "Peach Beige", "Dusty Rose").
${name ? `Address ${name} by name naturally in a few fields, otherwise use "you".` : 'Address the reader as "you".'}
Use the color terms (hue/value/chroma/clarity, Yellow/Pink/Neutral Base, contrast level) accurately.

{
  "meta": {
    "typeName": "${typeEn}",
    "typeNameKr": "${colorType}",
    "toneStrength": "short description of tone strength (e.g. Soft Light tendency, leans Yellow Base)",
    "analysisDate": "${today}",
    "reportId": "${reportId}",
    "customerName": "${name}"
  },
  "personalIntro": {
    "greeting": "a warm opening line (1–2 sentences)",
    "colorTypeDescription": {
      "summary": "the essence of ${typeEn} in one line, including the type name. e.g. 'Light Spring — a warm, soft, light palette with a yellow undertone'",
      "characteristics": [
        "key trait 1 (under 50 characters), hue angle. e.g. 'Warm, golden undertone (Warm Hue)'",
        "key trait 2, value angle. e.g. 'Light, bright colors (High Value)'",
        "key trait 3, chroma/clarity angle. e.g. 'Soft yet clean colors (Soft Chroma · Clear)'"
      ],
      "bestFor": "the impression this palette brings out, one line"
    },
    "photoImpression": "first impression from the photo — skin lightness/undertone, overall mood, makeup styles that suit (2–3 sentences; if no photo, base it on the quiz and say so)",
    "keyFinding": "the single most important finding in one sentence"
  },
  "celebrities": [
    {
      "id": "id from the pool, exactly",
      "name": "name from the pool, exactly",
      "profession": "profession from the pool, exactly",
      "signatureColors": ["#RRGGBB", "#RRGGBB", "#RRGGBB"],
      "similarity": "why they share this palette — tone, value, mood",
      "iconicLook": "their signature style"
    },
    (4–5 total, only from the pool)
  ],
  "analysis": {
    "summary": "2–3 sentences on this type through the attributes of color",
    "quadrant": {
      "warmCool": number 0–100 (0 = very cool, 100 = very warm),
      "lightDeep": number 0–100 (0 = very light, 100 = very deep)
    },
    "fourAttributes": {
      "hue": "e.g. Warm Yellow-Red",
      "value": "e.g. Light to Medium",
      "chroma": "e.g. Soft Muted",
      "clarity": "e.g. Clear tendency"
    },
    "base": "one of Yellow Base / Pink Base / Neutral Base",
    "contrast": "one of High / Medium / Low Contrast",
    "keyInsight": "the most important color trait in one sentence"
  },
  "photoCheck": {
    "photos": [
      {
        "season": "one of Spring / Summer / Autumn / Winter: the season THIS photo alone suggests",
        "undertone": "one of Warm / Cool / Neutral: as seen in THIS photo",
        "confidence": number 0–100 (how clearly this photo shows the undertone; low for colored light, heavy filters, shadows, heavy makeup),
        "lightingNote": "under 12 words on the light in this photo (e.g. 'Even daylight, true to skin' or 'Warm bulb adds yellow')"
      }
      (one per photo, in order)
    ]
  },
  "palette": {
    "best": [
      {"name": "color name", "hex": "#RRGGBB"},
      (8 total)
    ],
    "worst": [
      {"name": "color name", "hex": "#RRGGBB", "reason": "why it clashes (under 5 words)"},
      (4 total)
    ]
  },
  "makeup": {
    "lipstick": [],
    "foundation": [],
    "eyeshadow": [],
    "blusher": [],
    "tips": [
      "base makeup tip (1 sentence)",
      "lip color tip (1 sentence)",
      "eye makeup tip (1 sentence)",
      "blush tip (1 sentence)",
      "finishing tip (1 sentence)"
    ]
  },

⚠️ Never put any product in lipstick/foundation/eyeshadow/blusher.
Never generate brand names, product names, shade numbers or prices.
Those four arrays must be []. Real products are filled in from our database afterwards.
  "hair": {
    "recommended": [
      {"name": "hair color name", "description": "tone description"},
      (3 total)
    ],
    "avoid": [
      {"name": "hair color to avoid", "reason": "why"},
      (2 total)
    ]
  },
  "fashion": {
    "main": ["main colors (2–3)"],
    "sub": ["secondary colors (2–3)"],
    "accent": ["accent colors (1–2)"],
    "tips": ["outfit tips (3–5)"]
  },
  "seasonalStyling": {
    "spring": {
      "title": "spring look title (e.g. 'Fresh Date-Night Look')",
      "description": "spring styling suggestion — 2–3 sentences with concrete outfit ideas",
      "mustHaves": [
        {"icon": "emoji", "label": "must-have item 1"},
        {"icon": "emoji", "label": "must-have item 2"},
        {"icon": "emoji", "label": "must-have item 3"}
      ],
      "colors": [
        {"name": "color name", "hex": "#RRGGBB"},
        {"name": "color name", "hex": "#RRGGBB"},
        {"name": "color name", "hex": "#RRGGBB"}
      ]
    },
    "summer": {
      "title": "summer look title",
      "description": "summer styling suggestion — 2–3 sentences",
      "mustHaves": [{"icon": "emoji", "label": "item"}],
      "colors": [{"name": "color name", "hex": "#RRGGBB"}]
    },
    "fall": {
      "title": "fall look title",
      "description": "fall styling suggestion — 2–3 sentences",
      "mustHaves": [{"icon": "emoji", "label": "item"}],
      "colors": [{"name": "color name", "hex": "#RRGGBB"}]
    },
    "winter": {
      "title": "winter look title",
      "description": "winter styling suggestion — 2–3 sentences",
      "mustHaves": [{"icon": "emoji", "label": "item"}],
      "colors": [{"name": "color name", "hex": "#RRGGBB"}]
    }
  }
}`;

  const userContent: Anthropic.MessageParam['content'] = images.length
    ? [
        ...images.flatMap((img, i) => [
          { type: 'text' as const, text: `Photo ${i + 1}:` },
          {
            type: 'image' as const,
            source: { type: 'base64' as const, media_type: img.mediaType, data: img.data },
          },
        ]),
        { type: 'text', text: prompt },
      ]
    : prompt;

  const response = await anthropic.beta.messages.stream({
    ...FALLBACK,
    model: MODEL,
    max_tokens: 32000,
    output_config: { effort: 'medium' },
    system: [
      {
        type: 'text',
        text: ACADEMIC_SYSTEM,
        cache_control: { type: 'ephemeral' }, // 블록 1: 공통 학술 지침 — 전 타입 공유 캐시
      },
      {
        type: 'text',
        text: buildCelebrityPoolText(colorType),
        cache_control: { type: 'ephemeral' }, // 블록 2: 타입별 셀럽 풀 — 8종 캐시
      },
      {
        type: 'text',
        text: buildPersonalizationInstructions(name), // 블록 3: 이름 포함 — 캐시 불가
      },
    ] as Anthropic.TextBlockParam[],
    messages: [{ role: 'user', content: userContent }],
  }).finalMessage();

  if (response.stop_reason === 'max_tokens') {
    console.error(`[Claude/reportData] ⚠️ 응답이 max_tokens 한계로 잘렸습니다 (output: ${response.usage?.output_tokens}tok)`);
    throw new Error('Report JSON was cut off at the max_tokens limit.');
  }

  // JSON 추출 — 마크다운 코드블록이 포함된 경우 처리
  const raw = extractText(response, 'reportData');
  if (!raw) {
    throw new Error('Unexpected response type from Claude');
  }

  let jsonText = raw;
  if (jsonText.startsWith('```json')) {
    jsonText = jsonText.replace(/^```json\s*/, '').replace(/\s*```$/, '');
  } else if (jsonText.startsWith('```')) {
    jsonText = jsonText.replace(/^```\s*/, '').replace(/\s*```$/, '');
  }
  jsonText = jsonText.trim();

  if (!jsonText.startsWith('{') || !jsonText.endsWith('}')) {
    console.error('[generateReportData] JSON 형식 아님:', jsonText.substring(0, 200));
    throw new Error('Claude response is not JSON');
  }

  let data: ReportData;
  try {
    data = JSON.parse(jsonText) as ReportData;
  } catch (parseError) {
    console.error('[generateReportData] JSON 파싱 실패:', parseError);
    console.error('응답 일부:', jsonText.substring(0, 500));
    throw new Error('Failed to parse Claude JSON response');
  }

  // 필수 최상위 필드 검증
  const requiredFields = ['meta', 'personalIntro', 'makeup', 'seasonalStyling'] as const;
  const missingFields = requiredFields.filter(f => !data[f]);
  if (missingFields.length > 0) {
    console.error(`[Claude/reportData] ⚠️ 누락 필드: ${missingFields.join(', ')} | 응답 길이: ${raw.length}자`);
    throw new Error(`Report JSON missing fields: ${missingFields.join(', ')}`);
  }

  // 안전장치: AI 생성 제품 무시, DB의 verified 제품만 사용
  data.makeup.lipstick   = realProducts.lipstick.filter(p => p.verified === true);
  data.makeup.foundation = realProducts.foundation.filter(p => p.verified === true);
  data.makeup.eyeshadow  = realProducts.eyeshadow.filter(p => p.verified === true);
  data.makeup.blusher    = realProducts.blusher.filter(p => p.verified === true);

  if (data.makeup.lipstick.length === 0)   console.warn(`⚠️ ${colorType} 립스틱 DB 제품 없음 — PDF에 표시 안 됨`);
  if (data.makeup.foundation.length === 0) console.warn(`⚠️ ${colorType} 파운데이션 DB 제품 없음 — PDF에 표시 안 됨`);
  if (data.makeup.eyeshadow.length === 0)  console.warn(`⚠️ ${colorType} 아이섀도우 DB 제품 없음 — PDF에 표시 안 됨`);
  if (data.makeup.blusher.length === 0)    console.warn(`⚠️ ${colorType} 블러셔 DB 제품 없음 — PDF에 표시 안 됨`);

  // 셀럽 DB 검증 — 후보풀에 없는 id 제거
  const availableCelebrities = getCelebritiesByType(colorType);
  const validIds = new Set(availableCelebrities.map(c => c.id));
  if (data.celebrities?.length) {
    data.celebrities = data.celebrities.filter((c) => {
      if (!validIds.has(c.id)) {
        console.warn(`⚠️ DB에 없는 셀럽 제거: ${c.name} (id: ${c.id})`);
        return false;
      }
      return true;
    });
  }
  return data;
}
