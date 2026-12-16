import { ExperimentShell } from "./ExperimentShell";
import styles from "./OeeExperiment.module.css";

const scenarios = [
  { time: 85, speed: 80, yieldRate: 95 },
  { time: 90, speed: 90, yieldRate: 95 },
  { time: 92, speed: 95, yieldRate: 98 },
];

const percent = (n: number) => n.toFixed(1) + "%";

function read(position: number) {
  const index = Math.floor(position);
  const start = scenarios[index]!;
  const end = scenarios[index + 1] ?? start;
  const rate = (key: keyof typeof start) => start[key] + (end[key] - start[key]) * (position - index);
  const time = rate("time"), speed = rate("speed"), yieldRate = rate("yieldRate");
  // Multiply before rounding: 90 x 90 x 95 corresponds to 76.95%, displayed as 77.0%.
  const oee = Math.round(time * speed * yieldRate / 1000) / 10;
  const bars = [
    { label: "時間稼働率", value: time },
    { label: "性能稼働率", value: speed },
    { label: "良品率", value: yieldRate },
    { label: "OEE", value: oee },
  ];
  return {
    input: "時間稼働率 × 性能稼働率 × 良品率",
    inputValue: [time, speed, yieldRate].map(percent).join(" × "),
    output: "OEE",
    outputValue: percent(oee),
    graph: <ul className={styles.bars}>
      {bars.map(({ label, value }) => <li key={label}>
        <span>{label}</span>
        <span className={styles.rail} aria-hidden="true"><i style={{ width: value + "%" }} /></span>
        <strong>{percent(value)}</strong>
      </li>)}
    </ul>,
  };
}

export default function OeeExperiment({ conclusion }: { conclusion: string }) {
  return <ExperimentShell read={read} story={{
    frames: [
      { name: "一見悪くない", value: 0, caption: "85% × 80% × 95% ＝ OEE 64.6%（掛け算で大きく低下）" },
      { name: "段取短縮・チョコ停改善", value: 1, caption: "90% × 90% × 95% ＝ OEE 77.0%" },
      { name: "優良水準", value: 2, caption: "92% × 95% × 98% ＝ OEE 85.7%" },
    ],
    conclusion,
  }} />;
}
