const BIZ = {
  name:       '컬러랩',
  ceo:        '이형진',
  regNo:      '602-18-96743',
  mailOrder:  '제2026-경기양주-1851호',
  address:    '경기도 양주시 삼숭로58번길 141 704-103',
  email:      'kumokiri@naver.com',
  phone:      '010-2060-7039',
} as const;

export default function BusinessInfo() {
  return (
    <address className="not-italic text-xs leading-relaxed text-gray-400 dark:text-gray-500">
      <span>Business name: {BIZ.name} (ColorLab)</span>
      <span className="mx-1.5 opacity-40">|</span>
      <span>Representative: {BIZ.ceo}</span>
      <br />
      <span>Business registration no. (Korea): {BIZ.regNo}</span>
      <br />
      <span>Online business registration no. (Korea): {BIZ.mailOrder}</span>
      <br />
      <span>Address (Republic of Korea): {BIZ.address}</span>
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
