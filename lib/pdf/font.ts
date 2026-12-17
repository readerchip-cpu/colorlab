import { Font } from '@react-pdf/renderer';

Font.register({
  family: 'Pretendard',
  fonts: [
    { src: '/fonts/Pretendard-Light.otf', fontWeight: 300 },
    { src: '/fonts/Pretendard-Regular.otf', fontWeight: 400 },
    { src: '/fonts/Pretendard-Bold.otf', fontWeight: 700 },
  ],
});

// 2026-12-17 화보 톤: 제목용 세리프(웹과 같은 Instrument Serif, 한 굵기)
Font.register({
  family: 'InstrumentSerif',
  src: '/fonts/InstrumentSerif-Regular.ttf',
});

// 2026-12-17 모바일 PDF 본문 — 웹과 같은 Instrument Sans
Font.register({
  family: 'InstrumentSans',
  fonts: [
    { src: '/fonts/InstrumentSans-Regular.ttf', fontWeight: 400 },
    { src: '/fonts/InstrumentSans-SemiBold.ttf', fontWeight: 600 },
  ],
});
