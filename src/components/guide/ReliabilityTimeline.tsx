import { Bulb } from "./MachineInterval";
import { PackagingMachine } from "./WorkshopSprite";
import styles from "./ReliabilityFigures.module.css";

const log = [
  {state:"稼働", hours:480}, {state:"修復", hours:8},
  {state:"稼働", hours:520}, {state:"修復", hours:12},
] as const;
const total = log.reduce((sum,s)=>sum+s.hours,0);
const segments = log.map((s,i)=>({...s, start:log.slice(0,i).reduce((sum,v)=>sum+v.hours,0)}));

const bulbTrials = [
  { label:1, hours:720 },
  { label:2, hours:840 },
  { label:3, hours:900 },
] as const;
const longestTrial = Math.max(...bulbTrials.map(trial=>trial.hours));

function BulbTrials() {
  return <figure className={styles.chart} aria-label="新品の電球3個がついていた時間">
    <p className={styles.axisStart}>共通の起点：使用開始（0時間）</p>
    <ol className={styles.trials}>
      {bulbTrials.map(({label,hours})=><li key={label}>
        <strong>{label}個目</strong>
        <span className={styles.trialBulb}><Bulb lit/></span>
        <div className={styles.trialTrack} style={{width:hours/longestTrial*100+"%"}}>
          <span aria-hidden="true" className={styles.trialBar}/>
          <span className={styles.bulbMarker}><Bulb lit={false}/></span>
          <span className={styles.trialEnd}><b>{hours}時間</b>でつかなくなった</span>
        </div>
      </li>)}
    </ol>
    <figcaption>帯は電球がついていた時間。消えた電球の位置が、それぞれつかなくなった時点です。</figcaption>
  </figure>;
}

export default function ReliabilityTimeline({measure}:{measure:"mttr"|"mtbf"|"mttf"|"availability"}) {
  if(measure==="mttf") return <BulbTrials/>;
  const focus = measure==="mttr"?"修復":"稼働";
  const example = measure==="availability";
  const repairs = segments.filter(s=>s.state==="修復");
  const work = segments.filter(s=>s.state==="稼働");
  const uptime=work.reduce((sum,s)=>sum+s.hours,0);
  const downtime=total-uptime;
  const mark=(state:string)=>!example&&state===focus?"◆ ":"";
  return <figure className={example?`${styles.factory} ${styles.chart} ${styles.blueprint}`:styles.chart} aria-label="包装機の稼働と修復の時間軸">
    <figcaption>包装機の運転履歴｜全1,020時間</figcaption>
    {measure==="availability" && <ol className={styles.historyFrames} aria-label="包装機の運転履歴を順に読む">
      {segments.map(({state,hours},i)=><li key={hours}>
        <PackagingMachine state={state==="修復"?"repair":i===0?"running":"start"}/>
        <span>{i+1}. {state==="修復"?"停止・修復":i===0?"稼働":"再稼働"}</span>
        <strong>{hours}時間</strong>
      </li>)}
    </ol>}
    <div className={styles.band}>
      <svg viewBox={`0 0 ${total} 40`} preserveAspectRatio="none" role="img" aria-label={segments.map(s=>s.state+s.hours+"時間").join("、")}>
        {segments.map(({state,hours,start})=><g key={hours}>
          <rect data-hours={hours} x={start} width={hours} height="40" fill={example?(state==="修復"?"var(--factory-rust)":"var(--factory-green)"):(state==="修復"?"#934e33":"#c4dccc")}/>
          {!example && state===focus && <path d={`M${start} 1h${hours}M${start} 39h${hours}`} stroke="#244d43" strokeWidth="2" vectorEffect="non-scaling-stroke"/>}
        </g>)}
      </svg>
      {work.map(s=><div className={example?`${styles.inBand} ${styles.factoryLabel}`:styles.inBand} key={s.start} style={{left:s.start/total*100+"%",width:s.hours/total*100+"%"}}>
        <span>{example ? <span className={styles.numberBadge} aria-hidden="true">①</span> : mark(s.state)}稼働</span><strong>{s.hours}時間</strong>
      </div>)}
    </div>
    <svg className={styles.leaders} viewBox={`0 0 ${total} 22`} preserveAspectRatio="none" aria-hidden="true">
      {repairs.map(({hours,start},i)=><path key={hours} d={`M${start+hours/2} 0v5L${total*(i+.5)/repairs.length} 17v5`} fill="none" stroke="#81472f" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/>)}
    </svg>
    <div className={styles.labels}>{repairs.map(s=><div key={s.start}><span>{example ? <span className={styles.numberBadge} aria-hidden="true">②</span> : mark(s.state)}停止・修復</span><strong>{s.hours}時間</strong></div>)}</div>
    {example && <dl className={styles.summaryCards} aria-label="包装機の記録から求めた数値">
      <div><dt>① 機械が動いた時間（平均故障間隔：MTBF）</dt><dd>{uptime/work.length}時間<span>稼働480 hと520 hの平均</span></dd></div>
      <div><dt>② 修理にかかった時間（平均修復時間：MTTR）</dt><dd>{downtime/repairs.length}時間<span>停止・修復8 hと12 hの平均</span></dd></div>
      <div><dt>③ 全体として機械が稼働していた割合（アベイラビリティ）</dt><dd>{(100*uptime/total).toFixed(2)}%<span>稼働1,000 h ÷ 全体1,020 h</span></dd></div>
    </dl>}
  </figure>;
}
