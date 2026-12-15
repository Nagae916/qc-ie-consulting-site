import { useExperimentPlayback } from "./ExperimentShell";
import shell from "./ExperimentShell.module.css";
import s from "./MttrExperiment.module.css";

const repair = 2;
const availability = (hours: number) => (100 * hours / (hours + repair)).toFixed(1) + "%";

// Keep a 100-hour observation window as the interval between failures grows.
function Timeline({ hours }: { hours: number }) {
  const cycle = hours + repair;
  return <svg viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true">
    <rect width="100" height="6" fill="#1C3B2B" />
    {Array.from({ length: Math.floor(100 / cycle) + 1 }, (_, i) =>
      <rect key={i} x={i * cycle + hours} width={repair} height="6" fill="#6C5640"
        stroke="#F2E8CF" vectorEffect="non-scaling-stroke" />)}
  </svg>;
}

function sweep(progress: number) {
  // Pause at the upper bound, then return to the representative cycle.
  const t = Math.min(1, progress / .84);
  const back = Math.max(0, (progress - .9) / .1);
  const ease = (x: number) => x * x * (3 - 2 * x);
  return 8 + 90 * ease(t) - 50 * ease(back);
}

export default function MtbfExperiment({ conclusion }: { conclusion: string }) {
  const { root, state, progress, restart, toggle } = useExperimentPlayback();
  const hours = sweep(progress);
  const label = Number(hours.toFixed(1)) + "時間";
  return <div ref={root} className={`${shell.figure} ${s.experiment} ${s.interval}`}
    data-motion-story="" data-state={state} id="故障するまでにどれだけ稼働したかを確かめる">
    <header className={shell.header}>
      <strong>MTTR = 2時間（固定）</strong>
      <button type="button" onClick={toggle}>{state === "playing" ? "⏸ 一時停止" : "▶ 再生"}</button>
      <button type="button" onClick={restart}>↺ もう一度</button>
    </header>
    <div className={shell.track} aria-hidden="true"><i style={{ transform: `scaleX(${progress})` }} /></div>
    <dl className={s.metrics}>
      <div><dt>MTBF</dt><dd>{label}</dd></div>
      <div><dt>固有稼働率</dt><dd>{availability(hours)}</dd></div>
    </dl>
    <div className={s.chart}>
      <div className={s.legend}><span>稼働時間</span><span>修理時間</span></div>
      <p><b>MTBF 8時間</b><strong>{availability(8)}</strong></p>
      <Timeline hours={8} />
      <p><b>MTBF {label}</b><strong>{availability(hours)}</strong></p>
      <Timeline hours={hours} />
      <div className={s.axis}><span>0時間</span><span>50時間</span><span>100時間</span></div>
    </div>
    <div className={s.result} role="status">{state === "finished" && <p>{conclusion}</p>}</div>
  </div>;
}
