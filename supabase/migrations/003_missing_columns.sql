-- ============================================================
-- colorlab (003) — 코드가 쓰는데 마이그레이션에 없던 컬럼
-- 예전 DB 는 대시보드에서 손으로 추가했던 것으로 보인다. 2026-12-16 새 프로젝트(us-east-1) 생성 때 정리.
-- 002_utm_tracking.sql 의 view 가 utm_source / referrer 를 쓰므로 002 보다 먼저 실행한다.
-- 반복 실행 안전.
-- ============================================================
ALTER TABLE test_sessions
  ADD COLUMN IF NOT EXISTS customer_name          text,
  ADD COLUMN IF NOT EXISTS started_at             timestamptz,
  ADD COLUMN IF NOT EXISTS diagnosis_completed_at timestamptz,
  ADD COLUMN IF NOT EXISTS reached_paywall        boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS paywall_reached_at     timestamptz,
  ADD COLUMN IF NOT EXISTS paid_at                timestamptz,
  ADD COLUMN IF NOT EXISTS analysis_status        text,
  ADD COLUMN IF NOT EXISTS analysis_completed_at  timestamptz,
  ADD COLUMN IF NOT EXISTS referrer               text,
  ADD COLUMN IF NOT EXISTS utm_source             text;
