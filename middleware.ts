import { NextResponse, type NextRequest } from 'next/server';

/**
 * 운영(production)에서 숨기는 페이지:
 *  - /preview/*, /test-pdf : 개발 확인용
 *  - /subscribe, /payment-complete : 한국판 전용(정기결제·PG 심사용). 영어판에서는 쓰지 않는다
 * Vercel 미리보기 배포와 로컬 개발에서는 그대로 열린다.
 */
const HIDDEN = [/^\/preview(\/|$)/, /^\/test-pdf(\/|$)/, /^\/subscribe(\/|$)/, /^\/payment-complete(\/|$)/];

export function middleware(req: NextRequest) {
  const isProd = process.env.VERCEL_ENV === 'production';
  if (isProd && HIDDEN.some(re => re.test(req.nextUrl.pathname))) {
    return new NextResponse('Not found', { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/preview/:path*', '/test-pdf/:path*', '/subscribe/:path*', '/payment-complete/:path*'],
};
