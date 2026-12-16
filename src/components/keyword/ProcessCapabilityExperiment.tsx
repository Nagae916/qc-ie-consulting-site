import { ExperimentShell } from "./ExperimentShell";
import styles from "./ProcessCapabilityExperiment.module.css";

const center = 200, tolerance = 110;
const lower = center - tolerance, upper = center + tolerance;
const samples = Array.from({ length: 191 }, (_, i) => 10 + i * 2);

function read(position: number) {
  // The first transition narrows the spread but shifts the mean by 40% of the half-tolerance.
  const cp = .85 + .65 * Math.min(1, position);
  const sigma = tolerance / (3 * cp);
  const mean = center + tolerance * .4 * (1 - Math.abs(position - 1));
  const cpk = Math.min(upper - mean, mean - lower) / (3 * sigma);
  const density = (x: number) => 3200 / sigma * Math.exp(-.5 * ((x - mean) / sigma) ** 2);
  const curve = samples.map(x => x + "," + (182 - density(x)).toFixed(2)).join(" ");
  return {
    input: "Cp", inputValue: cp.toFixed(2),
    output: "Cpk", outputValue: cpk.toFixed(2),
    graph: <svg className={styles.chart} viewBox="0 0 400 224" role="img" aria-label="規格下限・上限と工程の正規分布">
      <rect x={lower} y="32" width={2 * tolerance} height="150" fill="#4A6252" opacity=".08" />
      <path d="M10 182H390 M200 32V182" stroke="#6C5640" strokeDasharray="3 4" />
      <polygon points={curve} fill="#E2C15A" opacity=".52" />
      <polyline points={curve} fill="none" stroke="#1C3B2B" strokeWidth="2.5" />
      <path d={`M${lower} 29V189 M${upper} 29V189`} stroke="#6C5640" strokeWidth="2" />
      <text x={lower} y="20">LSL</text>
      <text x={upper} y="20">USL</text>
      <line x1={mean} x2={mean} y1={182 - density(mean)} y2="182" stroke="#1C3B2B" strokeWidth="2" />
      <circle cx={mean} cy={182 - density(mean)} r="5" fill="#E2C15A" stroke="#1C3B2B" strokeWidth="2" />
      <g transform={`translate(${mean} 205)`}>
        <path d={`M${-3 * sigma} -6v12m0 -6h${6 * sigma}m0 -6v12`} stroke="#4A6252" strokeWidth="2" />
        <rect x="-19" y="-10" width="38" height="20" fill="#F2E8CF" />
        <text y="6">6σ</text>
      </g>
    </svg>,
  };
}

export default function ProcessCapabilityExperiment({ conclusion }: { conclusion: string }) {
  return <ExperimentShell read={read} story={{
    frames: [
      { name: "ばらつきが広く規格からはみ出す", value: 0, caption: "Cp 0.85 / Cpk 0.85" },
      { name: "ばらつきは細いが中心が右へ偏っている", value: 1, caption: "Cpだけ高くても不良が出る" },
      { name: "中心を合わせて規格内に余裕で収まる", value: 2, caption: "目安1.33クリア" },
    ],
    conclusion,
  }} />;
}
