import { adminClient } from '@/lib/supabase/admin';
import { TYPE_EN } from '@/lib/colorData';
import type { PersonalColorType } from '@/types';

// 랜딩에 보이는 영어권 고객 후기 — 고객이 게시에 동의했고(publish_consent) 운영자가 확인한(approved) 것만.
// 평균 별점·개수는 보여 주지 않는다(실제 숫자가 쌓이기 전에는 쓰지 않기로 함, 2026-12-17).
export interface PublishedReview {
  id: string;
  name: string;
  date: string;
  text: string;
  season: string | null;
  incentivized: boolean;
}

export async function getPublishedReviews(limit = 6): Promise<PublishedReview[]> {
  const { data, error } = await adminClient
    .from('reviews')
    .select('id, comment, display_name, incentivized, result_type, created_at')
    .eq('publish_consent', true)
    .eq('approved', true)
    .not('comment', 'is', null)
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error || !data) return [];
  return data.map((r) => ({
    id: r.id,
    name: r.display_name || 'ColorLab customer',
    date: new Date(r.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    text: r.comment as string,
    season: r.result_type ? TYPE_EN[r.result_type as PersonalColorType] ?? null : null,
    incentivized: r.incentivized,
  }));
}
