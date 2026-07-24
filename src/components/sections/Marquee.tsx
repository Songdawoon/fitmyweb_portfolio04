const words = [
  "포만감 있는 구성",
  "신선도 관리",
  "영양정보 공개",
  "실제 재료 중심",
  "지속 가능한 포장",
  "정기배송 · 언제든 조정",
];

export function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="relative overflow-hidden border-y border-line bg-leaf-deep py-4 text-white">
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap will-change-transform">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8 text-sm font-medium">
            {w}
            <span className="text-leaf/70">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
