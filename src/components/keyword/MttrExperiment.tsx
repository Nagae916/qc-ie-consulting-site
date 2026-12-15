import { useExperimentPlayback } from "./ExperimentShell";
import shell from "./ExperimentShell.module.css";
import s from "./MttrExperiment.module.css";

const mtbf = 90;
const initial = 10;
const target = 2;
const failures = 10;

function Cycle({ repair, highlight = false }: { repair: number; highlight?: boolean }) {
  const running = 100 * mtbf / (mtbf + repair);
  return <svg viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true">
    <rect width={running} height="6" fill="#1C3B2B" />
    <rect x={running} width={100-running} height="6" fill="#6C5640" />
    <path d={`M${running} 0v6`} stroke={highlight ? "#E2C15A" : "#F2E8CF"}
      strokeWidth={highlight ? 4 : 2} vectorEffect="non-scaling-stroke" />
  </svg>;
}

export default function MttrExperiment() {
  const { root, state, progress, toggle, restart } = useExperimentPlayback();
  const done = state === "finished";
  const repair = initial + (target - initial) * progress;
  const availability = 100 * mtbf / (mtbf + repair);
  const hours = (value: number) => value.toFixed(1) + " h";

  return <div id="試して確かめる修復を早めると稼働率はどう変わるか" ref={root}
    className={`${shell.figure} ${s.experiment}`} data-motion-story="" data-state={state}>
    <header className={shell.header}>
      <strong>MTBF（平均故障間隔）＝ {hours(mtbf)}（一定）</strong>
      <button type="button" onClick={toggle}>{state === "playing" ? "⏸ 一時停止" : "▶ 再生"}</button>
      <button type="button" onClick={restart}>↺ もう一度</button>
    </header>
    <div className={shell.track} aria-hidden="true"><i style={{ transform: `scaleX(${progress})` }} /></div>
    <dl className={s.metrics}>
      <div><dt>MTTR（平均修復時間）</dt><dd>{hours(repair)}</dd></div>
      <div><dt>アベイラビリティ（稼働率）</dt><dd>{availability.toFixed(2)}%</dd></div>
      <div><dt>10回故障あたりの総停止時間</dt><dd>{hours(failures * repair)}</dd></div>
    </dl>
    <div className={s.chart}>
      <div className={s.legend}><span>稼働時間</span><span>修理時間</span></div>
      <p><b>短縮前</b>90.0 h ＋ 10.0 h<strong>90.00%</strong></p>
      <Cycle repair={initial} />
      <p><b>短縮後</b>{hours(mtbf)} ＋ {hours(repair)}<strong>{availability.toFixed(2)}%</strong></p>
      <Cycle repair={repair} highlight={done} />
    </div>
    <div className={s.saving}>{done && <strong>80時間削減</strong>}</div>
    <div className={s.result} role="status">
      {done && <p>結論：MTBFを変えなくても、MTTRを10時間から2時間に短縮するだけでアベイラビリティは90.00%から97.83%へ大きく向上する。</p>}
    </div>
  </div>;
}
