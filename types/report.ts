import type { PersonalColorType } from './index';
import type { CosmeticProduct } from '@/lib/data/cosmetics';

interface SeasonalLook {
  title: string;
  description: string;
  mustHaves: Array<{ icon: string; label: string }>;
  colors: Array<{ name: string; hex: string }>;
}

export interface Celebrity {
  id?: string;
  name: string;
  profession?: string;
  similarity?: string;
  iconicLook?: string;
  signatureColors?: string[];
}

export interface PhotoRead {
  season: 'Spring' | 'Summer' | 'Autumn' | 'Winter';
  undertone: 'Warm' | 'Cool' | 'Neutral';
  confidence: number;
  lightingNote?: string;
  /** 브라우저 조명 점검 경고 코드(서버가 붙인다) */
  deviceWarnings?: string[];
}

export interface PhotoCheck {
  photos: PhotoRead[];
  /** 아래는 서버가 계산 — AI 가 쓰지 않는다 */
  agreement: 'single' | 'consistent' | 'mixed' | 'none';
  matchesQuiz: boolean;
  confidence: 'high' | 'medium' | 'low';
  retakeAvailable: boolean;
}

export interface ReportData {
  meta: {
    typeName: string;
    typeNameKr: PersonalColorType;
    toneStrength?: string;
    accentColor: string;       // injected in page.tsx (not from Claude)
    customerName?: string;
    analysisDate?: string;
  };
  palette: {
    best: Array<{ hex: string; name: string; mood?: string }>;
    worst: Array<{ hex: string; name: string; reason?: string }>;
    stylingNotes?: string[];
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
  analysis: {
    quadrant: { warmCool: number; lightDeep: number };
    fourAttributes: { hue: string; value: string; chroma: string; clarity: string };
    base: string;
    contrast: string;
    keyInsight?: string;
  };
  makeup: {
    lipstick: CosmeticProduct[];
    foundation: CosmeticProduct[];
    eyeshadow: CosmeticProduct[];
    blusher: CosmeticProduct[];
    tips?: string[];
  };
  hair: {
    recommended: Array<{ name: string; description: string }>;
    avoid?: Array<{ name: string; reason: string }>;
  };
  fashion: {
    main: string[];
    sub: string[];
    accent: string[];
    tips?: string[];
  };
  seasonalStyling: {
    spring: SeasonalLook;
    summer: SeasonalLook;
    fall: SeasonalLook;
    winter: SeasonalLook;
  };
  celebrities?: Celebrity[];
  /** 사진별 판정(AI) + 서버가 계산한 일치 여부·확신도. 2026-12-16 이전 리포트엔 없다 */
  photoCheck?: PhotoCheck;
  customAdvice?: {
    isRelated: boolean;
    answer: string;
  };
}
