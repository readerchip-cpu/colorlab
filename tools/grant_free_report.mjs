// 무료 리포트 제공(후기 테스터용). 결제 없이 세션을 열어 주고 금액 0 결제 기록을 남긴다.
// 이 세션에서 나온 후기는 /api/review 가 자동으로 incentivized=true(「Received a free report」 표기)로 저장한다.
// 매출 집계에서는 amount > 0 인 결제만 센다.
//
// 사용: 테스터가 무료 퀴즈를 끝낸 뒤 결과 주소(/result/<세션id>)를 보내 주면
//   node tools/grant_free_report.mjs <세션id> <테스터 이메일>
// → 테스터에게 https://colorlab.ai.kr/upload/<세션id> 를 보낸다. 리포트 메일·3일 뒤 후기 요청 메일은 이 이메일로 간다.
// 좋은 후기를 조건으로 걸지 않는다(FTC). 「솔직한 후기」만 부탁한다.
import { readFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const [sessionId, email] = process.argv.slice(2);
if (!/^[0-9a-f-]{36}$/i.test(sessionId ?? '') || !/^[^@\s]+@[^@\s]+$/.test(email ?? '')) {
  console.error('사용: node tools/grant_free_report.mjs <세션id> <이메일>');
  process.exit(1);
}

const env = Object.fromEntries(
  readFileSync(new URL('../.env.local', import.meta.url), 'utf8')
    .split(/\r?\n/)
    .filter((l) => /^[A-Z_]+=/.test(l))
    .map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]),
);
const db = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

const { data: session, error } = await db.from('test_sessions').select('id, is_paid').eq('id', sessionId).single();
if (error || !session) {
  console.error('세션을 찾을 수 없습니다:', sessionId);
  process.exit(1);
}
if (session.is_paid) {
  console.error('이미 열린 세션입니다(결제됐거나 이미 무료 제공).');
  process.exit(1);
}

const { error: payErr } = await db.from('payments').insert({
  session_id: sessionId,
  order_id: `COMP-${sessionId.slice(0, 8)}-${Date.now()}`,
  amount: 0,
  status: 'done',
  email,
});
if (payErr) throw payErr;
const { error: upErr } = await db.from('test_sessions').update({ is_paid: true, paid_at: new Date().toISOString() }).eq('id', sessionId);
if (upErr) throw upErr;

console.log(`열었습니다. 테스터에게 보낼 주소: https://colorlab.ai.kr/upload/${sessionId}`);
