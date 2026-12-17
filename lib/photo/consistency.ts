import type { PersonalColorType } from '@/types';
import type { PhotoCheck, PhotoRead } from '@/types/report';

/**
 * 사진 일관성 판정(필수 7번). AI 는 사진마다 시즌·언더톤·확신도만 적고,
 * 「서로 맞는지 / 설문과 맞는지 / 확신도」는 여기서 규칙으로 정한다(AI 자기평가를 그대로 믿지 않는다).
 */

const SEASON_OF: Record<string, PhotoRead['season']> = { 봄: 'Spring', 여름: 'Summer', 가을: 'Autumn', 겨울: 'Winter' };
const WARM_SEASONS = new Set(['Spring', 'Autumn']);

const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'] as const;
const UNDERTONES = ['Warm', 'Cool', 'Neutral'] as const;

function normalizeRead(raw: unknown): PhotoRead | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const season = SEASONS.find(s => s.toLowerCase() === String(r.season ?? '').trim().toLowerCase());
  const undertone = UNDERTONES.find(u => u.toLowerCase() === String(r.undertone ?? '').trim().toLowerCase());
  const confidence = Math.max(0, Math.min(100, Number(r.confidence)));
  if (!season || !undertone || Number.isNaN(confidence)) return null;
  return {
    season,
    undertone,
    confidence: Math.round(confidence),
    lightingNote: typeof r.lightingNote === 'string' ? r.lightingNote.slice(0, 120) : undefined,
  };
}

export function buildPhotoCheck(params: {
  aiPhotos: unknown;
  photoCount: number;
  quizType: PersonalColorType;
  deviceWarnings: string[][];
  priorAnalyses: number; // 이번 분석 전에 끝난 분석 횟수
}): PhotoCheck {
  const { aiPhotos, photoCount, quizType, deviceWarnings, priorAnalyses } = params;
  const quizSeason = SEASON_OF[quizType.split(' ')[0]];
  const quizUndertone: 'Warm' | 'Cool' = WARM_SEASONS.has(quizSeason) ? 'Warm' : 'Cool';

  const list = Array.isArray(aiPhotos) ? aiPhotos : [];
  const photos: PhotoRead[] = [];
  for (let i = 0; i < photoCount; i++) {
    const read = normalizeRead(list[i]);
    if (read) photos.push({ ...read, deviceWarnings: deviceWarnings[i]?.length ? deviceWarnings[i] : undefined });
  }

  if (photoCount === 0 || photos.length === 0) {
    return { photos, agreement: 'none', matchesQuiz: true, confidence: 'medium', retakeAvailable: false };
  }

  const confident = photos.filter(p => p.confidence >= 40);
  const tones = new Set(confident.map(p => p.undertone).filter(u => u !== 'Neutral'));
  const undertoneConflict = tones.size > 1;
  const seasons = new Set(photos.map(p => p.season));
  const agreement: PhotoCheck['agreement'] =
    photos.length === 1 ? 'single' : seasons.size === 1 && !undertoneConflict ? 'consistent' : 'mixed';

  const opposite = quizUndertone === 'Warm' ? 'Cool' : 'Warm';
  const matchesQuiz = !confident.some(p => p.undertone === opposite);
  const allSeasonMatch = photos.every(p => p.season === quizSeason);
  const minConf = Math.min(...photos.map(p => p.confidence));
  const anyWarnings = photos.some(p => p.deviceWarnings?.length);

  let confidence: PhotoCheck['confidence'];
  if (undertoneConflict || !matchesQuiz || photos.every(p => p.confidence < 50)) {
    confidence = 'low';
  } else if (allSeasonMatch && !anyWarnings && (agreement === 'consistent' ? minConf >= 65 : minConf >= 75)) {
    confidence = 'high';
  } else {
    confidence = 'medium';
  }

  return {
    photos,
    agreement,
    matchesQuiz,
    confidence,
    // 무료 재분석은 첫 분석 뒤 한 번 — 확신도와 관계없이 본인이 원하면(2026-12-17 사용자 결정)
    retakeAvailable: priorAnalyses === 0,
  };
}
