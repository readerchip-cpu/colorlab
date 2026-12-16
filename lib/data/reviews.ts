// 실제 고객 후기만 넣는다. 지어낸 후기·숫자는 넣지 않는다(미국 FTC 가짜 후기 규정, 국내 표시광고법).
// 출처: 당근 비즈프로필 「후기 관리」 화면(사용자 제공 스크린샷, 2026-12-16 반영).
// 원문 맞춤법 그대로. 당근에서 「더보기」로 잘린 뒷부분은 지어내지 않고 보이는 데까지만 쓴다.
// 이름은 당근 닉네임 앞 두 글자만 남기고 가린다.
// 영어판: text 는 original 의 번역(보이는 문장까지만). 화면에는 「한국어 후기 번역」으로 표시하고
// 미국 고객 후기처럼 보이게 하지 않는다.

export interface Review {
  name: string;
  rating: number;
  date: string;
  /** 화면에 보이는 영어 번역 */
  text: string;
  /** 당근 원문(한국어) */
  original: string;
}

export const REVIEW_LABEL = 'Translated from Korean · Karrot review';

export const REVIEWS: Review[] = [
  {
    name: 'pa***',
    rating: 5,
    date: 'May 2026',
    text:
      'I got my personal color analysis. As I get older, I thought maybe wearing and putting on colors that suit me would make me look a little prettier, so I asked even though I felt a bit shy about it, and I got a really detailed analysis as a PDF file. Even makeup colors that suit me perfectly and jewelry recommendations..',
    original:
      '퍼스널컬러 분석 받았습니다. 점점 나이들어가면서 나에게 어울리는 컬러라도 입어주고 발라주면 좀 예뻐보이지 않을까하는 맘에 염치 불구하고 부탁드렸는데 pdf 파일로 너무 자세한 분석을 받았습니다. 찰떡같이 어울리는 메이컵컬러와 쥬얼리 추천까지..',
  },
  {
    name: 'go***',
    rating: 5,
    date: 'May 2026',
    text:
      "I always thought I was a warm spring, but it turns out I'm a warm autumn! I kept feeling like warm spring wasn't a perfect fit haha. They asked me detailed questions and recommended products too, and I got a multi-page PDF so it was easy to understand! Thank you, I'm going shopping at Olive Young~!",
    original:
      '여태 봄웜인줄 알았는데 가을웜이래요! 왠지 봄웜이 찰떡은 아닌느낌이 계속 있었거든요 ㅎㅎ 꼼꼼하게 물어봐주시고 제품 추천도 해주셨어요 pdf파일로 여러장 받아서 쉽게 이해할수도 있었구요! 감사합니다 올영 쇼핑하러가야겠어요~!',
  },
];

export const REVIEW_COUNT = REVIEWS.length;
export const REVIEW_AVERAGE = REVIEWS.length
  ? Math.round((REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length) * 10) / 10
  : 0;
