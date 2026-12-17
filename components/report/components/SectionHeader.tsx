interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
  accentColor?: string;
}

// 2026-12-17 화보 톤: 세리프 번호(회색) + 세리프 제목. subtitle 은 제목을 영어로 한 번 더 쓴 것이라 그리지 않는다.
export function SectionHeader({ number, title }: SectionHeaderProps) {
  return (
    <div className="mb-6 border-t border-line pt-6">
      <p className="font-serif text-lg leading-none text-fog">{number}</p>
      <h2 className="mt-2 font-serif text-[2rem] leading-[1.1] text-ink">{title}</h2>
    </div>
  );
}
