-- 사진 처리 동의 시각 (동의 증빙). 사진 자체는 저장하지 않는다. 2026-12-16
ALTER TABLE test_sessions ADD COLUMN IF NOT EXISTS photo_consent_at timestamptz;
