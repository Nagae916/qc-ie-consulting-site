import { useState } from "react";
import type { KeywordPlatform } from "@/data/keyword-platform";
import s from "./KeywordLesson.module.css";

type Kind = NonNullable<KeywordPlatform["workbench"]>;
type Preset = readonly [string, number[]];
const presets: Record<Kind, Preset[]> = {
  "safety-stock":[["標準95%",[1,20,4]],["高保証99%",[3,20,4]],["LT短縮",[1,20,1]]],
  "xyz-analysis":[["X:定番品",[100,98,105,97,102,98]],["Y:季節品",[60,80,120,150,110,80]],["Z:特注品",[0,250,10,0,320,20]]],
  "mean-median-mode":[["対称データ",[20,30,40,40,40,50,60]],["外れ値あり",[20,30,40,40,40,50,200]],["二峰性",[20,20,20,50,80,80,80]]]
};
const factors=[1.28,1.65,2.05,2.33,3.09], levels=["90%","95%","98%","99%","99.9%"];
const fmt=(n:number)=>Number(n.toFixed(2)).toString();
const avg=(v:number[])=>v.reduce((a,b)=>a+b,0)/v.length;

function Slider({label,value,min,max,display,onChange}:{label:string;value:number;min:number;max:number;display:string;onChange:(n:number)=>void}){
  return <label className={s.parameter}><span>{label}</span><strong>{display}</strong><input aria-label={label} type="range" min={min} max={max} value={value} aria-valuetext={display} onChange={e=>onChange(e.currentTarget.valueAsNumber)}/></label>;
}
function Legend({label,dashed=false,color="#215c47",x=8,y=136}:{label:string;dashed?:boolean;color?:string;x?:number;y?:number}){
  return <g transform={`translate(${x},${y})`}><path d="M0 0h18" stroke={color} strokeWidth="2" strokeDasharray={dashed?"5 3":undefined}/><text x="22" y="4" fontSize="12">{label}</text></g>;
}
function SafetyStock({values,change}:{values:number[];change:(i:number,n:number)=>void}){
  const [level=1,sigma=20,lt=4]=values, qty=Math.ceil(factors[level]!*sigma*Math.sqrt(lt)),dy=70*qty/618, top=107-dy;
  return <div className={s.instrument}><div>
    <Slider label="目標サービス率（許容欠品率）" value={level} min={0} max={4} display={levels[level]+" (k="+factors[level]+")"} onChange={n=>change(0,n)}/>
    <Slider label="1日あたり需要の標準偏差 σ" value={sigma} min={5} max={50} display={sigma+"個"} onChange={n=>change(1,n)}/>
    <Slider label="調達リードタイム LT" value={lt} min={1} max={16} display={lt+"日"} onChange={n=>change(2,n)}/>
    </div><div className={s.result}><span>必要安全在庫数（個）</span><output aria-live="polite">{qty}個</output>
    <p>標準95%：66個 ／ {qty>66?"+":""}{fmt(100*(qty-66)/66)}%</p>
    <svg viewBox="0 0 300 152" role="img" aria-label="安全在庫（SS）"><rect x="12" y={top} width="276" height={dy} fill="#c9ddcf"/><path d={`M12 ${top-28}l88 28v-28l88 28v-28l100 28`} fill="none" stroke="#215c47" strokeWidth="2"/><path d={`M12 ${top}h276`} stroke="#a65821" strokeDasharray="5 3"/><Legend label="在庫量"/><Legend label="安全在庫（SS）" x={135} dashed color="#a65821"/></svg>
    <p>LTを1/4に短縮すると安全在庫は半分になる（√LT効果）</p></div></div>;
}
function Demand({values}:{values:number[]}){
  const [abc,setAbc]=useState("A"),mean=avg(values),sd=Math.sqrt(avg(values.map(v=>(v-mean)**2))),cv=sd/mean,group=cv<.25?"X":cv<.5?"Y":"Z",tag=abc+group;
  const policy: Record<string,string>={AX:"自動定量発注・少安全在庫",AZ:"見込み在庫を絞って受注生産/個別交渉",CZ:"在庫廃止・都度手配"};
  const y=(n:number)=>109-90*n/320;
  return <div className={s.instrument}><div><label>ABCランク <select value={abc} onChange={e=>setAbc(e.target.value)}>{["A","B","C"].map(v=><option key={v}>{v}</option>)}</select></label><p>X &lt; 0.25、Y: 0.25〜0.50、Z ≧ 0.50</p></div>
    <div className={s.result}><span>判定ランク</span><output aria-live="polite">{tag}</output><dl>{[["平均需要",mean],["標準偏差",sd],["変動係数（CV）",cv]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{fmt(Number(v))}</dd></div>)}</dl>
    <svg viewBox="0 0 300 152" role="img" aria-label="6か月の需要折れ線"><path d={`M12 ${y(mean)}h276`} stroke="#a65821" strokeDasharray="5 3"/><polyline points={values.map((v,i)=>(12+55*i)+","+y(v)).join(" ")} fill="none" stroke="#215c47" strokeWidth="2"/>{values.map((v,i)=><rect key={i} x={10+55*i} y={y(v)-2} width="4" height="4" fill="#215c47"/>)}<Legend label="月次需要"/><Legend x={134} label="平均需要" color="#a65821" dashed/></svg>
    <p>{policy[tag]??({X:"自動発注・低在庫",Y:"定期見直し・需要予測",Z:"受注生産（MTO）や個別管理"}[group])}</p></div></div>;
}
function Center({values,change}:{values:number[];change:(i:number,n:number)=>void}){
  const sorted=[...values].sort((a,b)=>a-b),mean=avg(values),median=sorted[3]!,counts=new Map<number,number>();
  for(const v of sorted) counts.set(v,(counts.get(v)??0)+1);
  const max=Math.max(...counts.values()),modes=[...counts].filter(([,n])=>n===max).map(([v])=>v);
  const x=(n:number)=>15+270*(n-20)/280;
  return <div className={s.instrument}><div><Slider label="7番目（最大値）のデータ値" value={values[6]!} min={40} max={300} display={values[6]+"分"} onChange={n=>change(6,n)}/><p>{values.join("・")}</p></div>
    <div className={s.result}><dl aria-live="polite">{[["平均値",fmt(mean)],["中央値",median],["最頻値",modes.join("・")]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    <svg viewBox="0 0 300 150" role="img" aria-label="ドットプロット"><path d="M12 48h276" stroke="#83938a"/>{[...counts].map(([v,n])=><g key={v}>{Array.from({length:n},(_,i)=><circle key={i} cx={x(v)} cy={42-i*8} r="3" fill="#215c47"/>)}</g>)}
    {[{label:"平均値",vs:[mean],c:"#9e2a2b"},{label:"中央値",vs:[median],c:"#215c47"},{label:"最頻値",vs:modes,c:"#a65821"}].map(({label,vs,c},i)=><g key={label}>{vs.map(v=><path key={v} d={`M${x(v)} ${54+i*18}v10`} stroke={c} strokeWidth="3"/>)}<Legend label={label} color={c} x={8+96*i}/></g>)}</svg></div></div>;
}
export default function BatchExperiment({kind}:{kind:Kind}){
  const choices=presets[kind],[values,set]=useState(choices[0]![1]);
  const change=(i:number,n:number)=>set(old=>old.map((v,j)=>j===i?n:v));
  return <><div className={s.presets} role="group" aria-label="試算条件">{choices.map(([label,v])=><button key={label} type="button" aria-pressed={v.every((n,i)=>n===values[i])} onClick={()=>set(v)}>{label}</button>)}</div>
    {kind==="safety-stock"?<SafetyStock values={values} change={change}/>:kind==="xyz-analysis"?<Demand values={values}/>:<Center values={values} change={change}/>}</>;
}
