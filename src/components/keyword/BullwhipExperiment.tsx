import { ExperimentShell } from "./ExperimentShell";
import styles from "./BullwhipExperiment.module.css";

const stages = ["顧客", "小売", "卸", "工場・部品"];
const isolated = [5, 12, 24, 42];
const shared = [5, 6, 7, 8];
const samples = Array.from({ length: 193 }, (_, i) => i / 48);

function read(position: number) {
  // Reveal one upstream oscillation per step, then damp all four together.
  const damping = Math.max(0, position - 3);
  const amplitudes = isolated.map((peak, i) => {
    const growth = Math.min(1, Math.max(0, position + 1 - i));
    return 5 + (peak - 5) * growth - (peak - shared[i]!) * damping;
  });
  const percent = (i: number) => "±" + Math.round(amplitudes[i]!) + "%";
  const wave = (values: number[]) => samples.map(t => {
    const height = values[Math.min(3, Math.floor(t))]! * 2;
    return (8 + t * 100) + "," + (106 - height * Math.sin(2 * Math.PI * t)).toFixed(2);
  }).join(" ");
  const points = wave(amplitudes);
  return {
    input: "顧客", inputValue: percent(0),
    output: "工場・部品", outputValue: percent(3),
    graph: <svg className={styles.chart} viewBox="0 0 416 262" role="img"
      aria-label={stages.map((name, i) => name + " " + percent(i)).join("、")}>
      <path d="M8 106H408" stroke="#6C5640" />
      {damping > 0 && <polyline points={wave(isolated)} fill="none" stroke="#6C5640" strokeDasharray="5 5" opacity=".55" strokeWidth="2" />}
      <polygon points={points} fill="#E2C15A" opacity=".55" />
      <polyline points={points} fill="none" stroke="#1C3B2B" strokeWidth="4" strokeLinejoin="round" />
      {stages.map((name, i) => <g key={name} transform={`translate(${58 + i * 100} 0)`}>
        <circle cx="-25" cy={106 - 2 * amplitudes[i]!} r="6" stroke="#1C3B2B" strokeWidth="2" fill="#E2C15A" />
        <text y="222">{name}</text>
        <text y="251">{percent(i)}</text>
      </g>)}
    </svg>,
  };
}

export default function BullwhipExperiment({ conclusion }: { conclusion: string }) {
  return <ExperimentShell read={read} story={{
    frames: [
      { name: "顧客", value: 0, caption: "顧客 ±5%" },
      { name: "小売", value: 1, caption: "顧客 ±5% → 小売 ±12%" },
      { name: "卸", value: 2, caption: "小売 ±12% → 卸 ±24%" },
      { name: "工場・部品", value: 3, caption: "卸 ±24% → 工場・部品 ±42%" },
      { name: "実需（POS）情報共有＋小ロット発注", value: 4, caption: "工場・部品 ±42% → ±8%" },
    ],
    conclusion,
  }} />;
}
