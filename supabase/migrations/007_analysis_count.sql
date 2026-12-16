-- 사진 분석 횟수: 첫 분석 + 확신도 낮을 때 무료 재촬영 1회까지만 허용(AI 비용 남용 방지)
ALTER TABLE test_sessions ADD COLUMN IF NOT EXISTS analysis_count integer NOT NULL DEFAULT 0;
