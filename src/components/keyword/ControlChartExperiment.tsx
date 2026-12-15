import { useExperimentPlayback } from "./ExperimentShell";
import shell from "./ExperimentShell.module.css";
import styles from "./ControlChartExperiment.module.css";

// Deviations in sigma units. A below-CL sample separates the baseline from the run.
const samples = [-.6, 1, .2, -1.3, .4, -.5, 1.3, -.9, .6, 1.5, .9, 1.8, 1.1, 2, 1.4, 3.6];
const x = (i: number) => 53 + i * 19;
const y = (sigma: number) => 110 - sigma * 24;

export default function ControlChartExperiment({ conclusion }: { conclusion: string }) {
  const { root, state, progress, toggle, restart } = useExperimentPlayback();
  // Hold the seven-point signal for two ticks before plotting the last sample.
  const count = progress === 1 ? samples.length : Math.min(15, 1 + Math.floor(progress * 17));
  const run = count >= 15;
  const exceeded = count === samples.length;
  const visible = samples.slice(0, count);
  const signal = run ? "中心線より上に7点連続（連の異常）" + (exceeded ? " → UCL超過（異常点）" : "")
    : "UCL・LCL内で安定推移";

  return <div ref={root} className={`${shell.figure} ${styles.chart}`} data-motion-story="" data-state={state}>
    <header className={shell.header}>
      <button type="button" onClick={toggle}>{state === "playing" ? "⏸ 一時停止" : "▶ 再生"}</button>
      <button type="button" onClick={restart}>↺ もう一度</button>
    </header>
    <div className={shell.track} aria-hidden="true"><i style={{ transform: `scaleX(${progress})` }} /></div>
    <svg viewBox="0 0 360 218" role="img" aria-label={`管理図：${signal}`}>
      {run && <rect x={x(8)-9} y={y(3)} width="132" height="72" fill="#E2C15A" opacity=".35" />}
      {["UCL", "CL", "LCL"].map((label, i) =>
        <g key={label} transform={`translate(0 ${y(3 - 3*i)})`}>
          <text y="6">{label}</text>
          <path d="M42 0H354" stroke={i === 1 ? "#4A6252" : "#6C5640"} strokeDasharray={i === 1 ? undefined : "6 3"} />
        </g>)}
      <polyline fill="none" stroke="#1C3B2B" strokeWidth="2.5"
        points={visible.map((value, i) => x(i) + "," + y(value)).join(" ")} />
      {visible.map((value, i) => <g key={i} transform={`translate(${x(i)} ${y(value)})`} stroke="#1C3B2B" strokeWidth="2">
        {value > 3 && <circle r="11" fill="#F2E8CF" />}
        <circle r={value > 3 ? 7 : 4} fill={run && i >= 8 ? "#E2C15A" : "#1C3B2B"} />
      </g>)}
      {run && <text x="264" y="136" textAnchor="middle">7点連続</text>}
      {exceeded && <text x="314" y="25" textAnchor="end">UCL超過</text>}
      <text x="198" y="210" textAnchor="middle">時系列 →</text>
    </svg>
    <p role="status">{signal}</p>
    <div className={shell.end}>{exceeded && <p>{conclusion}</p>}</div>
  </div>;
}
