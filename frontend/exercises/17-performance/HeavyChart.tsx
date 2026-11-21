// 重い部品のつもり（本物ならグラフライブラリで数百KB）
export default function HeavyChart() {
  const values = [12, 30, 22, 45, 38, 60, 52];
  return (
    <svg role="img" aria-label="売上グラフ" viewBox="0 0 140 60" width="280" height="120">
      {values.map((v, i) => (
        <rect key={i} x={i * 20 + 2} y={60 - v} width="16" height={v} fill="currentColor" opacity={0.7} />
      ))}
    </svg>
  );
}
