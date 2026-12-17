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
