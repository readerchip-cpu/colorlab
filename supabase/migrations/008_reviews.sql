-- 고객 후기(2026-12-17). 리포트 하단 별점 + 3일 뒤 후기 요청 메일로 모은다.
-- 게시는 publish_consent(고객 동의) AND approved(운영자 확인) 둘 다 참일 때만.
-- incentivized: 무료 리포트를 받고 쓴 후기(FTC 표기용) — 결제 금액 0 이면 서버가 자동으로 참.
CREATE TABLE IF NOT EXISTS reviews (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id       uuid NOT NULL UNIQUE REFERENCES test_sessions(id) ON DELETE CASCADE,
  rating           smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment          text CHECK (char_length(comment) <= 500),
  display_name     text CHECK (char_length(display_name) <= 40),
  publish_consent  boolean NOT NULL DEFAULT false,
  approved         boolean NOT NULL DEFAULT false,
  incentivized     boolean NOT NULL DEFAULT false,
  result_type      text,
  photo_confidence text,
  source           text NOT NULL DEFAULT 'report',  -- report | email
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;  -- 정책 없음: service_role 만 접근

-- 3일 뒤 후기 요청 메일(Resend 예약)의 id — 그 전에 후기를 남기면 취소한다
ALTER TABLE test_sessions ADD COLUMN IF NOT EXISTS review_email_id text;
