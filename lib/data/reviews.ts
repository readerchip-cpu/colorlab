// 실제 고객 후기만 넣는다. 지어낸 후기·숫자는 넣지 않는다(미국 FTC 가짜 후기 규정, 국내 표시광고법).
// 출처: 당근 비즈프로필 「후기 관리」 화면(사용자 제공 스크린샷, 2026-12-16 반영).
// 원문 맞춤법 그대로. 당근에서 「더보기」로 잘린 뒷부분은 지어내지 않고 보이는 데까지만 쓴다.
// 이름은 당근 닉네임 앞 두 글자만 남기고 가린다.

export interface Review {
  name: string;
  source: string;
  rating: number;
  date: string;
  text: string;
  type?: string;
}

export const REVIEWS: Review[] = [
  {
    name: 'pa***',
    source: '당근',
    rating: 5,
    date: '2026.05',
    text:
      '퍼스널컬러 분석 받았습니다. 점점 나이들어가면서 나에게 어울리는 컬러라도 입어주고 발라주면 좀 예뻐보이지 않을까하는 맘에 염치 불구하고 부탁드렸는데 pdf 파일로 너무 자세한 분석을 받았습니다. 찰떡같이 어울리는 메이컵컬러와 쥬얼리 추천까지..',
  },
  {
    name: 'go***',
    source: '당근',
    rating: 5,
    date: '2026.05',
    text:
      '여태 봄웜인줄 알았는데 가을웜이래요! 왠지 봄웜이 찰떡은 아닌느낌이 계속 있었거든요 ㅎㅎ 꼼꼼하게 물어봐주시고 제품 추천도 해주셨어요 pdf파일로 여러장 받아서 쉽게 이해할수도 있었구요! 감사합니다 올영 쇼핑하러가야겠어요~!',
  },
];

export const REVIEW_COUNT = REVIEWS.length;
export const REVIEW_AVERAGE = REVIEWS.length
  ? Math.round((REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length) * 10) / 10
  : 0;
