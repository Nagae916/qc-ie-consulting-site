import { useId, useState } from "react";
import type { KeywordPlatform } from "@/data/keyword-platform";
import styles from "./KeywordLesson.module.css";

type Experiment = NonNullable<KeywordPlatform["inventory"]>;
type Control = [label:string,min:number,max:number,step:number,unit:string];
type Config = {controls:Control[]; presets:[string,number[]][]; initial:number};
const configs:Record<Experiment["kind"],Config>={
  eoq:{initial:1,controls:[["1回の発注量 Q",200,3000,50,"個"],["年間需要量 D",2000,20000,100,"個"],["1回あたり発注費 S",1000,10000,100,"円"],["1個あたり年間保管費 H",20,300,1,"円"]],
    presets:[["小口発注",[500,10000,5000,100]],["EOQ最適",[1000,10000,5000,100]],["まとめ買",[2000,10000,5000,100]]]},
  "reorder-point":{initial:0,controls:[["1日平均需要",5,50,1,"個/日"],["調達リードタイム",1,14,1,"日"],["安全在庫",0,100,1,"個"]],
    presets:[["標準設定",[20,5,40]],["LT短縮",[20,3,40]],["需要増",[30,5,40]]]},
  "periodic-review":{initial:0,controls:[["発注間隔",1,30,1,"日"],["調達リードタイム",1,14,1,"日"],["1日予想需要",5,50,1,"個/日"],["安全在庫",0,100,1,"個"],["現在在庫",0,300,1,"個"],["発注残（入荷待ち）",0,200,1,"個"]],
    presets:[["標準在庫",[7,3,20,50,100,0]],["発注残有",[7,3,20,50,100,60]],["需要急増",[7,3,30,50,100,0]]]}
};
const fmt=new Intl.NumberFormat("ja-JP",{maximumFractionDigits:1});
function calculate(kind:Experiment["kind"],v:number[]){
  const [a=0,b=0,c=0,d=0,e=0,f=0]=v;
  if(kind==="eoq"){
    const order=b*c/a,hold=d*a/2,opt=Math.sqrt(2*b*c/d);
    return {label:"年間総費用",value:order+hold,unit:"円",rows:[["理論EOQ",fmt.format(opt)+"個"],["年間発注費",fmt.format(order)+"円"],["年間保管費",fmt.format(hold)+"円"],["EOQとの差額",fmt.format(order+hold-d*opt)+"円"]],parts:[order,hold]};
  }
  if(kind==="reorder-point")return {label:"発注点",value:a*b+c,unit:"個",rows:[["リードタイム中需要",a*b+"個"],["安全在庫",c+"個"]],parts:[a*b,c]};
  const target=(a+b)*c+d,q=Math.max(0,target-e-f);
  return {label:"今回発注量",value:q,unit:"個",rows:[["カバー期間",a+b+"日"],["必要総量",target+"個"],["現在在庫",e+"個"],["発注残",f+"個"]],parts:[e,f,q]};
}
function Plot({kind,values,parts}:{kind:Experiment["kind"];values:number[];parts:number[]}){
  const [a=1,b=1,c=1,d=1]=values;
  if(kind==="eoq"){
    const opt=Math.sqrt(2*b*c/d),max=Math.max(3000,opt*1.45),lo=Math.min(200,opt*.35);
    const xs=Array.from({length:96},(_,i)=>lo+(max-lo)*i/95),order=(q:number)=>b*c/q,hold=(q:number)=>q*d/2,total=(q:number)=>order(q)+hold(q);
    const ymax=Math.max(total(lo),total(max)),x=(q:number)=>16+287*(q-lo)/(max-lo),y=(cost:number)=>124-91*cost/ymax;
    const series=[{fn:order,color:"#215c47",dash:"5 3",label:"年間発注費"},{fn:hold,color:"#a65821",label:"年間保管費"},{fn:total,color:"#9e2a2b",label:"年間総費用"}];
    return <svg viewBox="0 0 320 190" role="img" aria-label="年間発注費・年間保管費・年間総費用と現在の発注量" fontSize="13" fill="#16382c">
      <text x="10" y="18">年間コスト（円）</text>
      <path d="M16 27v97h288" fill="none" stroke="#83938a"/>
      <path stroke="#637a77" strokeDasharray="2 3" d={`M${x(opt)} ${y(total(opt))}V124`}/>
      {series.map(({fn,color,dash,label},i)=><polyline key={label} fill="none" stroke={color} strokeDasharray={dash} strokeWidth={i===2?3:1.8} points={xs.map(q=>x(q).toFixed(1)+","+y(fn(q)).toFixed(1)).join(" ")}/>)}
      <circle cx={x(opt)} cy={y(hold(opt))} r="3" fill="#f7f6f1" stroke="#215c47" strokeWidth="2"/>
      <circle cx={x(a)} cy={y(total(a))} r="4" fill="#9e2a2b" stroke="#fff" strokeWidth="1.5"/>
      <text x={x(opt)} y="140" textAnchor="middle">Q*</text><text x="304" y="156" textAnchor="end">1回の発注量 Q</text>
      {series.map(({color,dash,label},i)=><g key={label} transform={`translate(${8+i*103},177)`}><path d="M0 0h18" stroke={color} strokeWidth={i===2?3:2} strokeDasharray={dash}/><text x="23" y="4">{label}</text></g>)}
    </svg>;
  }
  const sum=parts.reduce((n,p)=>n+p,0)||1;
  return <svg viewBox={kind==="reorder-point"?"0 0 300 103":"0 0 300 20"} role="img" aria-label={kind==="reorder-point"?"発注点と安全在庫":"現在在庫・発注残・今回発注量"}>
    {parts.map((p,i)=><rect key={i} x={parts.slice(0,i).reduce((n,v)=>n+v,0)/sum*300} width={p/sum*300} y="1" height="13" fill={["#16382c","#b56832","#688d80"][i]}/>)}
    {kind==="reorder-point" && <><path d={`M4 24L104 ${96-72*c/(sum+200)}V24L204 ${96-72*c/(sum+200)}V24L296 ${96-72*c/(sum+200)}`} fill="none" stroke="#16382c" strokeWidth="2"/><path d={`M4 ${96-72*sum/(sum+200)}h292`} stroke="#ac561c" strokeDasharray="4 3"/></>}
  </svg>;
}
export default function InventoryExperiment({experiment}:{experiment:Experiment}){
  const config=configs[experiment.kind],id=useId();
  const [values,set]=useState(config.presets[config.initial]![1]);
  const result=calculate(experiment.kind,values);
  return <div><p>{experiment.guide}</p><div className={styles.presets} role="group" aria-label="試算条件">
    {config.presets.map(([label,next])=><button type="button" key={label} aria-pressed={values.every((x,i)=>x===next[i])} onClick={()=>set(next)}>{label}</button>)}</div>
    <div className={styles.instrument}><div>{config.controls.map(([label,min,max,step,unit],i)=><div className={styles.parameter} key={label}>
      <label htmlFor={id+i}>{label}</label><strong>{fmt.format(values[i]!)} {unit}</strong>
      <input type="range" id={id+i} min={min} max={max} step={step} value={values[i]} onChange={e=>{const n=e.currentTarget.valueAsNumber;set(old=>old.map((v,j)=>j===i?n:v));}}/></div>)}</div>
      <div className={styles.result}><span>{result.label}</span><output aria-live="polite">{fmt.format(result.value)}<small>{result.unit}</small></output>
      <dl>{result.rows.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <Plot kind={experiment.kind} values={values} parts={result.parts}/></div></div></div>;
}
