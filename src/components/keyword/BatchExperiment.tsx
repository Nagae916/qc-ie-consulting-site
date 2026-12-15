import type { KeywordPlatform } from "@/data/keyword-platform";
import { ExperimentShell, Point, type Story } from "./ExperimentShell";

type Kind=Extract<NonNullable<KeywordPlatform["workbench"]>,"safety-stock"|"xyz-analysis"|"mean-median-mode">;
const stories:Record<Kind,Story>={
  "safety-stock":{frames:[
    {name:"短い納期",value:1,caption:"納期が1日なら、需要の標準偏差20個に安全係数を掛けます。"},
    {name:"納期延長",value:9,caption:"納期が長くなるほど需要の不確かさが増え、安全在庫の帯が厚くなります。"},
    {name:"標準納期",value:4,caption:"納期を標準の4日に戻すと、安全在庫は1日の場合の2倍になります。"}
  ],conclusion:"安全在庫は納期の平方根に比例。サービス率95%なら納期1日で33個、4日で66個。"},
  "xyz-analysis":{frames:[
    {name:"不規則な需要",value:90,caption:"月間需要の振れが大きいと、平均に対する標準偏差の比も大きくなります。"},
    {name:"中程度の変動",value:45,caption:"平均需要はそのままでも、山と谷が浅くなると変動係数は下がります。"},
    {name:"安定した需要",value:5,caption:"月ごとの差が小さくなると、需要が安定したXランクに着地します。"}
  ],conclusion:"変動係数は標準偏差÷平均。平均100個でも、月ごとの振れでZ・Y・Xに分かれます。"},
  "mean-median-mode":{frames:[
    {name:"対称な分布",value:60,caption:"左右が対称な7件の記録では、平均値・中央値・最頻値が一致します。"},
    {name:"外れ値",value:200,caption:"最大値だけが大きくなると、中央値や最頻値よりも平均値が動きます。"},
    {name:"基準の分布",value:60,caption:"最大値を元に戻すと、三つの代表値は再び同じ位置にそろいます。"}
  ],conclusion:"最大値が60分から200分になると平均は40分から60分へ。中央値・最頻値は40分のまま。"}
};
const ink="#1c3b2b", warm="#6c5640", accent="#796019";
function SafetyPlot({qty}:{qty:number}){
  const top=99-qty*.55;
  return <svg viewBox="0 0 320 131" role="img" aria-label="在庫量の推移と安全在庫の帯">
    <rect x="12" y={top} width="296" height={99-top} fill="#c9ddcf"/>
    <path d={`M12 ${top-30}l98 30v-30l98 30v-30l100 30`} fill="none" stroke={ink} strokeWidth="2"/>
    <path d={`M12 ${top}h296`} stroke={warm} strokeDasharray="5 3"/><Point x={308} y={top}/>
    <path d="M12 116h18" stroke={ink}/><text x="36" y="120">在庫量</text>
    <path d="M144 116h18" stroke={warm} strokeDasharray="5 3"/><text x="168" y="120">安全在庫</text>
  </svg>;
}
function demand(v:number){
  const values=[-1,1,-.5,.5,-1,1].map(n=>100+n*v);
  const avg=values.reduce((a,b)=>a+b,0)/values.length;
  const sd=Math.sqrt(values.reduce((a,b)=>a+(b-avg)**2,0)/values.length),cv=sd/avg;
  const y=(n:number)=>107-n*.46;
  return {input:"月間需要の最大偏差",inputValue:v.toFixed(1)+" 個",output:"変動係数・ランク",outputValue:cv.toFixed(3)+" / "+(cv<.25?"X":cv<.5?"Y":"Z"),
    graph:<svg viewBox="0 0 320 141" role="img" aria-label="6ヶ月の需要と平均100個の基準線">
      <path d={`M14 ${y(avg)}h290`} stroke={warm} strokeDasharray="5 3"/>
      <polyline points={values.map((n,i)=>(14+58*i)+","+y(n)).join(" ")} fill="none" stroke={ink} strokeWidth="2"/>
      {values.map((n,i)=><circle key={i} cx={14+58*i} cy={y(n)} r="2.5" fill={ink}/>)}<Point x={304} y={y(values[5]!)}/>
      <text x="14" y="126">1ヶ月目</text><text x="115" y="126">破線：平均100個</text><text x="305" y="126" textAnchor="end">6ヶ月目</text>
    </svg>};
}
function center(v:number){
  const values=[20,30,40,40,40,50,v], mean=values.reduce((a,b)=>a+b,0)/values.length;
  const counts=new Map<number,number>();for(const n of values) counts.set(n,(counts.get(n)??0)+1);
  const x=(n:number)=>90+(n-20)*1.15;
  return {input:"7件目の最大値",inputValue:v.toFixed(1)+" 分",output:"平均値",outputValue:mean.toFixed(1)+" 分",
    graph:<svg viewBox="0 0 320 130" role="img" aria-label="7件のドットプロットと平均値・中央値・最頻値の位置">
      <text x="8" y="26">使用時間</text><path d="M88 33h212" stroke="#91a196"/>
      {[...counts].map(([n,k])=><g key={n}>{Array.from({length:k},(_,i)=><circle key={i} cx={x(n)} cy={28-8*i} r="3" fill={ink}/>)}</g>)}
      {[[mean,"平均値",accent],[values[3]!,"中央値",ink],[40,"最頻値",warm]].map(([n,label,color],i)=><g key={String(label)} transform={`translate(0,${52+i*23})`}>
        <text x="8" y="4">{label}</text><path d="M88 0h212" stroke="#d4dbd1"/>
        {i===0?<Point x={x(Number(n))} y={0}/>:<circle cx={x(Number(n))} cy="0" r="3.5" fill={String(color)}/>}
      </g>)}<text x="90" y="123">20分</text><text x="300" y="123" textAnchor="end">200分</text>
    </svg>};
}
export default function BatchExperiment({kind}:{kind:Kind}){
  return <ExperimentShell story={stories[kind]} read={value=>{
    if(kind==="xyz-analysis") return demand(value);
    if(kind==="mean-median-mode") return center(value);
    const qty=Math.ceil(1.65*20*Math.sqrt(value));
    return {input:"調達リードタイム",inputValue:value.toFixed(1)+" 日",output:"必要安全在庫",outputValue:qty+" 個",graph:<SafetyPlot qty={qty}/>};
  }}/>;
}
