-- ============================================================
-- colorlab (005) — 영어판 재출시 대비 (2026-12-16)
-- 1) RLS 켜기: 정책을 만들지 않으므로 anon/authenticated 키로는 아무것도 못 읽는다.
--    앱은 서버에서 service_role 키(adminClient)로만 접근하고, service_role 은 RLS 를 우회하므로 동작은 그대로다.
--    (001 은 RLS 를 껐는데, 그러면 공개 anon 키만으로 이메일·리포트를 읽을 수 있었다.)
-- 2) view 는 호출자 권한으로 실행해 RLS 를 우회하지 않게 한다.
-- 3) amount 를 USD 소수점(예: 6.99)도 받도록 numeric 으로 바꾼다.
-- 반복 실행 안전.
-- ============================================================
ALTER TABLE test_sessions          ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments               ENABLE ROW LEVEL SECURITY;
ALTER TABLE billing_subscriptions  ENABLE ROW LEVEL SECURITY;

ALTER VIEW marketing_by_channel SET (security_invoker = true);

ALTER TABLE payments ALTER COLUMN amount TYPE numeric(10,2);
