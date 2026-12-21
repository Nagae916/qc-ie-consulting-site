import { useState } from "react";
import data from "@/data/stats-map-and-cases.json";
import s from "./IndustrialStatistics.module.css";

const { foodCase: food, spinningSpcCase: yarn } = data;
const { measurements, baselineAssumptions: limits, cplSeparateExamples: processes } = yarn;
const [treatment, control] = food.table;
const signed = (n: number) => (n > 0 ? "＋" : "") + n;

export function ChangeGraph() {
  const [raw, setRaw] = useState(String(control?.week8));
  const [score, setScore] = useState(control?.week8 ?? 50);
  const valid = (v: string) => v.trim() !== "" && Number.isInteger(+v) && +v >= 0 && +v <= 100;
  function update(v: string) {
    setRaw(v);
    if (valid(v)) setScore(+v);
  }
  if (!treatment || !control) return null;
  const change = score - control.baseline;
  const diff = treatment.change - change;
  const low = Math.max(0, Math.min(48, score) - 4);
  const high = Math.min(100, Math.max(58, score) + 4);
  const y = (v: number) => 234 - 194 * (v - low) / (high - low);
  return <figure id={food.interactiveDiagramSpec.diagramId}>
    <h2>図A｜2群の変化量</h2>
    <div className={s.controls}>
      <label>比較群の8週後（点） <input type="number" aria-describedby="range" aria-invalid={!valid(raw)}
        min={0} max={100} step={1} value={raw} onChange={e=>update(e.target.value)} /></label>
      <button type="button" onClick={()=>update(String(control.week8))}>リセット</button>
    </div>
    <p id="range" role="status">{!valid(raw) && "0〜100の整数を入力してください。"}</p>
    <svg viewBox="0 0 460 286" role="img" aria-label={food.interactiveDiagramSpec.caption}>
      {[low, (low+high)/2, high].map(v=><g key={v}>
        <text x={6} y={y(v)+6}>{v}</text>
        <path className={s.grid} d={`M52 ${y(v)}H433`}/>
      </g>)}
      <text x="6" y="17">点</text>
      <path className={s.line} d={`M95 ${y(treatment.baseline)}L372 ${y(treatment.week8)}`}/>
      <path className={s.dash} d={`M95 ${y(control.baseline)}L372 ${y(score)}`}/>
      {[95,372].map(x=><g key={x}>
        <circle cx={x} cy={y(x===95?treatment.baseline:treatment.week8)} r="6" />
        <rect fill="#6C5640" x={x-5} y={y(x===95?control.baseline:score)-5} width="10" height="10"/>
        <text x={x} y="270" textAnchor="middle">{x===95?"開始時":"8週後"}</text>
      </g>)}
    </svg>
    <output>● 成分X群 {signed(treatment.change)}点　■ 比較群 {signed(change)}点<br/>
      <strong>群間差 {signed(diff)}点</strong></output>
  </figure>;
}

function Selector({ label, labels, value, onChange, initial }: {
  label: string; labels: string[]; value: number; onChange: (v: number)=>void; initial: number;
}) {
  return <div className={s.controls} role="group" aria-label={label}>
    {labels.map((text,i)=><button type="button" key={text}
      aria-pressed={value===i} onClick={()=>onChange(i)}>{text}</button>)}
    <button type="button" onClick={()=>onChange(initial)}>リセット</button>
  </div>;
}

const charts = [
  { title:"個々の値", min:15.9, max:18.4, lower:limits.lsl, upper:null },
  { title:"5本平均 X̄", min:16.2, max:18.4, lower:limits.lclX, upper:limits.uclX },
  { title:"範囲 R", min:0, max:0.9, lower:limits.lclR, upper:limits.uclR },
];

export function ControlCharts() {
  const [index,setIndex] = useState(2);
  const current = measurements[index];
  if (!current) return null;
  const x = (i:number) => 75 + i * 85;
  return <figure id={yarn.interactiveDiagramSpecs[0]?.diagramId}>
    <h2>図B｜規格と管理限界</h2>
    <Selector label="採取時刻" value={index} initial={2} labels={measurements.map(r=>r.time)} onChange={setIndex} />
    <p>安定期基準：X̿ ＝ {limits.xDoubleBar}、R̄ ＝ {limits.rBar}、n ＝ {limits.n}（強度：cN/tex）</p>
    {charts.map(({title,min,max,lower,upper},k)=>{
      const y = (v:number)=>119-(v-min)*103/(max-min);
      const values = k===0 ? current.values : [k===1?current.mean:current.range];
      const signal = values.some(v=>v<lower || (upper!==null && v>upper));
      return <div key={title} className={s.tier}>
        <strong>{title}</strong>　{upper===null?"規格下限 16.0":`管理限界 ${lower}〜${upper}`}
        <svg viewBox="0 0 465 158" role="img" aria-label={title+"（cN/tex）"}>
          <rect x={x(index)-31} y="5" width="62" height="124" fill="#E2C15A" fillOpacity=".28"/>
          {[lower,upper].map(v=>v===null?null:<path key={v} className={s.dash} d={`M35 ${y(v)}H450`}/>)}
          {k!==0 && <polyline className={s.line} points={measurements.map((r,i)=>[x(i),y(k===1?r.mean:r.range)].join(",")).join(" ")}/>}
          {measurements.map((r,i)=><g key={r.time}>
            <text x={x(i)} y={151} textAnchor="middle">{r.time}</text>
            {k===0 ? r.values.map((v,j)=><circle key={j} cx={x(i)+(j-2)*11} cy={y(v)} r="4"/>) :
              k===1 && r.mean<lower ? <path d={`M${x(i)} ${y(r.mean)+8}l-7 -12h14z`} fill="#6C5640"/> :
              <circle cx={x(i)} cy={y(k===1?r.mean:r.range)} r="5"/>}
          </g>)}
        </svg>
        <output>{current.time}：{k===0 ? Math.min(...values).toFixed(1)+"〜"+Math.max(...values).toFixed(1) : values[0]} cN/tex
          <strong>{signal?"　下限割れ":k===0?"　規格内":"　管理限界内"}</strong></output>
      </div>;
    })}
  </figure>;
}

export function Capability() {
  const [index,setIndex] = useState(0);
  const row = processes[index];
  if (!row) return null;
  const x = (v:number)=>64+126*(v-16);
  const start = x(row.mu-3*row.sigma);
  return <figure id={yarn.interactiveDiagramSpecs[1]?.diagramId}>
    <h2>図C｜別の安定工程の下側工程能力指数</h2>
    <Selector label="工程" labels={processes.map(r=>r.process.charAt(0))} initial={0} value={index} onChange={setIndex}/>
    <svg viewBox="0 0 460 180" role="img" aria-label={yarn.interactiveDiagramSpecs[1]?.caption}>
      <path className={s.dash} d={`M${x(row.lsl)} 42V159`}/>
      <path className={s.line} d={`M${x(row.mu)} 42V159`}/>
      <path d={`M${start} 93H${x(row.mu)}`} stroke="#E2C15A" strokeWidth="12"/>
      <path className={s.line} d={`M${start} 84v18`}/>
      <text x={x(row.lsl)} y="25" textAnchor="middle">下限 16.0</text>
      <text x={x(row.mu)} y="25" textAnchor="middle">平均 {row.mu.toFixed(1)}</text>
      <text x={(start+x(row.mu))/2} y="76" textAnchor="middle">3σ ＝ {(3*row.sigma).toFixed(1)}</text>
      <path className={s.grid} d="M5 142H451"/>
      {[16,17,18,19].map(v=><text key={v} x={x(v)} y="177" textAnchor="middle">{v}</text>)}
    </svg>
    <output>{row.process}　σ ＝ {row.sigma} cN/tex　<strong>Cpl ＝ {row.cpl.toFixed(2)}</strong></output>
    <p>{row.note}</p>
  </figure>;
}
