import { useExperimentPlayback } from "./ExperimentShell";
import s from "./EoqExperiment.module.css";

// Annual costs in units of 10,000 yen (D = 10,000, S = 5,000, H = 100).
const order = (q: number) => 10000 * 5000 / q / 10000;
const holding = (q: number) => q * 100 / 2 / 10000;
const total = (q: number) => order(q) + holding(q);
const money = (cost: number) => cost.toFixed(1) + "万円";
const curves = [
  { name: "年間発注費", cost: order, color: "#6C5640", dash: "7 4" },
  { name: "年間在庫保管費", cost: holding, color: "#4A6252", dash: "2 4" },
  { name: "年間総費用", cost: total, color: "#1C3B2B" },
].map(line => ({
  ...line,
  points: Array.from({ length: 221 }, (_, i) => {
    const q = 200 + 10 * i;
    return q + "," + (27 - line.cost(q)).toFixed(4);
  }).join(" "),
}));

const x = (q: number) => (q - 200) / 2200 * 100 + "%";
const y = (value: number) => value / 27 * 100 + "%";
const ease = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;

function quantity(progress: number) {
  if (progress < .15) return 500;
  if (progress < .5) return 500 + 1500 * ease((progress - .15) / .35);
  if (progress < .63) return 2000;
  return 2000 - 1000 * ease((progress - .63) / .37);
}

function CostPlot({ q, done }: { q: number; done: boolean }) {
  return <div className={s.chart} role="img" aria-label="発注量と年間費用。1,000個で発注費と保管費が各5.0万円、総費用が最小10.0万円。">
    <span className={s.unit}>年間費用（万円）</span>
    <div className={s.axes}>
      <svg viewBox="200 0 2200 27" preserveAspectRatio="none" aria-hidden="true">
        {curves.map(line => <polyline key={line.name} points={line.points} vectorEffect="non-scaling-stroke"
          fill="none" stroke={line.color} strokeWidth={line.dash ? 2.6 : 4} strokeDasharray={line.dash} strokeLinecap="round" />)}
      </svg>
      {[0,5,10,15,20,25].map(v => <span className={s.yTick} style={{bottom:y(v)}} key={v}>{v}</span>)}
      {[200,500,1000,1500,2000,2400].map(v => <span className={s.xTick} style={{left:x(v)}} key={v}>{v.toLocaleString("ja-JP")}</span>)}
      <div className={s.guide} style={{left:x(q)}}>
        <span className={s.marker} style={{bottom:y(total(q))}}>
          {done && <b className={s.minimum}>② 年間総費用（最小）<span>＝ 10.0万円</span></b>}
        </span>
        {done ? <>
          <b className={s.optimum}>ここが最適発注量 Q* ＝ 1,000個！</b>
          <span className={s.marker} style={{bottom:y(order(q))}}>
            <b className={s.intersection}>① 年間発注費 ＝ <span>年間在庫保管費 ＝ 5.0万円</span></b>
          </span>
        </> : curves.slice(0,2).map(line => <i key={line.name} style={{bottom:y(line.cost(q)),background:line.color}} />)}
      </div>
    </div>
    <span className={s.axisTitle}>発注量 Q（個）</span>
  </div>;
}

export function EoqExperiment() {
  const { root, state, progress, toggle, restart } = useExperimentPlayback();
  const done = state === "finished";
  const q = Math.round(quantity(progress));
  return <div ref={root} className={s.experiment} data-motion-story="" data-state={state}>
    <header className={s.controls}>
      <strong>発注量 Q <span>{q.toLocaleString("ja-JP")}個</span></strong>
      <button type="button" onClick={toggle}>{state === "playing" ? "Ⅱ 一時停止" : "▶ 再生"}</button>
      <button type="button" onClick={restart}>↺ もう一度</button>
    </header>
    <div className={s.track} aria-hidden="true"><i style={{transform:"scaleX(" + progress + ")"}} /></div>
    <dl className={s.metrics}>
      {curves.map(line => <div key={line.name}>
        <dt><svg width="26" height="6" aria-hidden="true"><path d="M2 3h22" stroke={line.color} strokeWidth="3" strokeLinecap="round" strokeDasharray={line.dash} /></svg>{line.name}</dt>
        <dd>{money(line.cost(q))}</dd>
      </div>)}
    </dl>
    <CostPlot q={q} done={done} />
    <div className={s.result} aria-live="polite">
      <strong>✦ グラフの着地点（ここがポイント！）</strong>
      <h3>ここが最適発注量 Q*（EOQ）<wbr />＝ 1,000個（年10回発注）</h3>
      <dl>
        <div><dt>① 年間発注費＝年間在庫保管費</dt><dd>＝5.0万円</dd></div>
        <div><dt>② 年間総費用</dt><dd>＝10.0万円（最小）</dd></div>
      </dl>
    </div>
  </div>;
}
