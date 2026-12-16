import { ExperimentShell } from "./ExperimentShell";
import styles from "./InventoryOptimizationExperiment.module.css";

const frames = [
  { name: "欠品損失", value: 85, caption: "サービス率 85.0% ／ 欠品損失" },
  { name: "安全在庫の増加", value: 99, caption: "95%を超えたあたりから安全在庫（保管コスト）が急カーブで跳ね上がる" },
  { name: "最適バランス点", value: 95, caption: "サービス率 95.0% / 安全在庫と欠品コストの総和最小" },
] as const;

// Illustrative cost indices, not a stock recommendation. 500/p + 20p is minimal at p=5.
function model(rate: number) {
  const risk = 100 - rate;
  const holding = 500 / risk;
  const shortage = 20 * risk;
  return { holding, shortage, total: holding + shortage };
}

const x = (rate: number) => 32 + (rate - 85) * 21;
const y = (cost: number) => 224 - cost * 0.36;
const series = [
  { key: "holding", label: "保管コスト", color: "#4A6252" },
  { key: "shortage", label: "欠品損失", color: "#6C5640" },
  { key: "total", label: "総コスト", color: "#1C3B2B" },
] as const;

const curves = series.map(({ key, color }) =>
  <polyline key={key} fill="none" stroke={color} strokeWidth={key === "total" ? 5 : 3}
    strokeDasharray={key === "shortage" ? "7 5" : undefined}
    points={Array.from({ length: 141 }, (_, i) => {
      const rate = 85 + i / 10;
      return x(rate) + "," + y(model(rate)[key]);
    }).join(" ")} />
);

function read(value: number) {
  const rate = Number(value.toFixed(1));
  const costs = model(rate);
  return {
    input: "サービス率", inputValue: rate.toFixed(1) + "%",
    extra: { label: "安全在庫", value: Math.round(costs.holding) + "個" },
    output: "総コスト", outputValue: costs.total.toFixed(1),
    graph: <div className={styles.chart}>
      <div className={styles.legend}>
        {series.map(({ key, label, color }) =>
          <span key={key}><i style={{ borderColor: color }} />{label}</span>)}
      </div>
      <svg viewBox="0 0 360 265" role="img" aria-label={`サービス率 ${rate.toFixed(1)}%、保管コスト ${costs.holding.toFixed(1)}、欠品損失 ${costs.shortage.toFixed(1)}、総コスト ${costs.total.toFixed(1)}`}>
        <path d="M32 18V224H326" fill="none" stroke="#6C5640" strokeWidth="1.5"/>
        <text x="44" y="31" textAnchor="start">コスト（指数）</text>
        <path d={`M${x(rate)} 38V224`} stroke="#E2C15A" strokeWidth="4" />
        {curves}
        {[85, 90, 95, 99].map(n =>
          <text key={n} x={x(n)} y="252" textAnchor="middle">{n}%</text>)}
        {series.map(({ key, color }) =>
          <circle key={key} cx={x(rate)} cy={y(costs[key])} r={key === "total" ? 7 : 4}
            fill="#E2C15A" stroke={color} strokeWidth="2.5" />)}
        <g className={styles.minimum} transform={`translate(${x(95)} ${y(model(95).total)})`}>
          <circle r="12" stroke="#E2C15A" strokeWidth="4" fill="none"/>
          <path d="M-41-80H41V-40H8L0-27-8-40H-41Z" fill="#1C3B2B" stroke="#E2C15A" strokeWidth="2"/>
          <text y="-53" textAnchor="middle" fill="#E2C15A">最小</text>
        </g>
      </svg>
      <small>数値例：欠品率 p（%）＝ 100 − サービス率（%）<br/>
        安全在庫（個）・保管コスト ＝ 500 ÷ p<br/>欠品損失 ＝ 20 × p</small>
    </div>,
  };
}

export default function InventoryOptimizationExperiment({ conclusion }: { conclusion: string }) {
  return <ExperimentShell story={{ frames, conclusion }} read={read} />;
}
