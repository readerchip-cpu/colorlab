// 영문 표기 2026-12-17 — 대표자 이름은 여권 철자 Lee Hyeongjin (2026-12-17 사용자 확인).
// 주소는 도로명주소 공식 영문 표기(juso.go.kr) 순서: 동-호, 건물번호 도로명, 시, 도, 국가.
export const BIZ = {
  name:       'ColorLab (컬러랩)',
  ceo:        'Lee Hyeongjin',
  regNo:      '602-18-96743',
  mailOrder:  '2026-Gyeonggi Yangju-1851',
  address:    '704-103, 141 Samsung-ro 58beon-gil, Yangju-si, Gyeonggi-do, Republic of Korea',
  email:      'kumokiri@naver.com',
  phone:      '+82 10-2060-7039',
} as const;

export default function BusinessInfo() {
  return (
    <address className="not-italic text-xs leading-relaxed text-gray-400 dark:text-gray-500">
      <span>Business name: {BIZ.name}, a sole proprietorship registered in the Republic of Korea</span>
      <br />
      <span>Owner: {BIZ.ceo}</span>
      <br />
      <span>Business registration no. (Korea): {BIZ.regNo}</span>
      <br />
      <span>Mail-order business registration no. (Korea): {BIZ.mailOrder}</span>
      <br />
      <span>Address: {BIZ.address}</span>
      <br />
      <span>Email: </span>
      <a
        href={`mailto:${BIZ.email}`}
        className="hover:text-violet-500 dark:hover:text-purple-400 transition-colors"
      >
        {BIZ.email}
      </a>
      <span className="mx-1.5 opacity-40">|</span>
      <span>Phone: {BIZ.phone}</span>
    </address>
  );
}
