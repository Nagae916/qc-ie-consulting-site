import { useExperimentPlayback } from "./ExperimentShell";
import shell from "./ExperimentShell.module.css";
import styles from "./QualityCostExperiment.module.css";

const categories = [
  { name: "予防", color: "#1C3B2B" },
  { name: "評価", color: "#4A6252" },
  { name: "内部失敗", color: "#E2C15A" },
  { name: "外部失敗", color: "#6C5640" },
];

// Illustrative amounts in ten thousand yen, ordered by prevention investment.
const scenarios = [
  [5, 16, 36, 63], [10, 16, 28, 42], [15, 16, 21, 28],
  [20, 16, 15, 18], [25, 16, 11, 11], [30, 16, 8, 6],
  [35, 16, 7, 5], [40, 16, 6, 4], [45, 16, 5, 3],
].map(costs => {
  let total = 0;
  const bars = costs.map((cost, index) => {
    total += cost;
    return { cost, top: total, ...categories[index]! };
  });
  return { bars, total };
});
const minimum = scenarios.reduce((best, row, i) => row.total < scenarios[best]!.total ? i : best, 0);
const x = (i: number) => 24 + i * 39;
const y = (cost: number) => 190 - cost * 1.25;
const line = scenarios.map((row, i) => x(i) + "," + y(row.total)).join(" ");

export default function QualityCostExperiment({ conclusion }: { conclusion: string }) {
  const { root, state, progress, toggle, restart } = useExperimentPlayback();
  const last = scenarios.length - 1;
  // Sweep the whole range, then return to the least expensive mix.
  const index = Math.round(progress < .8 ? last * progress / .8 : last + (minimum - last) * (progress - .8) / .2);
  const current = scenarios[index]!;
  const done = state === "finished";
  return <div ref={root} className={`${shell.figure} ${styles.costs}`} data-motion-story="" data-state={state}>
    <header className={shell.header}>
      <button type="button" onClick={toggle}>{state === "playing" ? "⏸ 一時停止" : "▶ 再生"}</button>
      <button type="button" onClick={restart}>↺ もう一度</button>
    </header>
    <div className={shell.track} aria-hidden="true"><i style={{ transform: `scaleX(${progress})` }} /></div>
    <p className={styles.total}>総品質コスト{done && "（最小）"} <strong>{current.total}万円</strong></p>
    <svg viewBox="0 0 360 227" role="img" aria-label={`予防コスト ${current.bars[0]!.cost}万円、総品質コスト ${current.total}万円`}>
      {scenarios.map(({ bars, total }, i) => <g key={i} opacity={i === index ? 1 : .42}>
        {bars.map(bar => <rect key={bar.name} x={x(i)-13} y={y(bar.top)}
          width="26" height={bar.cost * 1.25} fill={bar.color} />)}
        {i === index && <rect x={x(i)-16} y={y(total)-3} width="32" height={total * 1.25 + 6}
          stroke="#1C3B2B" fill="none" strokeWidth="2" />}
      </g>)}
      <polyline points={line} fill="none" stroke="#1C3B2B" strokeWidth="3" />
      <circle cx={x(index)} cy={y(current.total)} r="7" fill="#E2C15A" stroke="#1C3B2B" strokeWidth="3" />
      <text x={x(index)} y={y(current.total)-16} textAnchor="middle">{current.total}</text>
      <text x="8" y="218">低</text>
      <text x="180" y="218" textAnchor="middle">予防コストへの投資水準 →</text>
      <text x="352" y="218" textAnchor="end">高</text>
    </svg>
    <dl className={styles.values}>
      {current.bars.map(bar => <div key={bar.name}>
        <dt><i style={{ backgroundColor: bar.color }} />{bar.name}</dt><dd>{bar.cost}万円</dd>
      </div>)}
    </dl>
    <div role="status" className={shell.end}>{done && <p>{conclusion}</p>}</div>
  </div>;
}
