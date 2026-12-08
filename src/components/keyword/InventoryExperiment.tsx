import type { KeywordPlatform } from "@/data/keyword-platform";
import { ExperimentShell, Point, type Story } from "./ExperimentShell";

type Kind=NonNullable<KeywordPlatform["inventory"]>["kind"];
const stories:Record<Kind,Story>={
  eoq:{frames:[
    {name:"小口発注",value:500,caption:"小口で何度も発注すると、保管費より年間発注費が大きくなります。"},
    {name:"まとめ買い",value:2000,caption:"まとめ買いで発注回数は減りますが、平均在庫と保管費は増えます。"},
    {name:"最適発注量",value:1000,caption:"発注量を戻すと、二つの費用が等しくなる点で総費用が最小になります。"}
  ],conclusion:"1回1,000個で発注費と保管費が各5万円、年間総費用は10万円。"},
  "reorder-point":{frames:[
    {name:"短納期",value:3,caption:"納品までが短ければ、入荷を待つ間に使う在庫は少なく済みます。"},
    {name:"長納期",value:8,caption:"納期が延びるほど入荷までの需要が増え、高い在庫水準で発注します。"},
    {name:"標準納期",value:5,caption:"標準の5日間に使う100個に、安全在庫40個を足します。"}
  ],conclusion:"発注点は「納期中の需要＋安全在庫」。この条件では140個。"},
  "periodic-review":{frames:[
    {name:"入荷待ち",value:60,caption:"発注済みでこれから入る分は、今回の発注量から差し引きます。"},
    {name:"発注残が多い",value:120,caption:"手元の在庫が同じでも、入荷待ちが多いほど追加の発注は減ります。"},
    {name:"標準在庫",value:0,caption:"入荷待ちがなければ、必要総量と手元の在庫との差を発注します。"}
  ],conclusion:"必要総量250個から現在庫100個と発注残を引く。発注残ゼロなら150個。"}
};
const fmt=new Intl.NumberFormat("ja-JP",{maximumFractionDigits:0});
const order=(q:number)=>10000*5000/q, hold=(q:number)=>q*100/2, total=(q:number)=>order(q)+hold(q);
const x=(q:number)=>14+(q-250)*282/2250, y=(cost:number)=>116-cost*90/220000;
const series=[{label:"年間発注費",fn:order,color:"#215c47",dash:"5 3"},{label:"年間保管費",fn:hold,color:"#a65821"},{label:"年間総費用",fn:total,color:"#903031"}]
  .map(row=>({...row,points:Array.from({length:91},(_,i)=>{const q=250+25*i;return x(q)+","+y(row.fn(q));}).join(" ")}));
function CostPlot({q}:{q:number}){
  return <svg viewBox="0 0 320 164" role="img" aria-label="発注量に対する年間費用。赤い点は現在の総費用">
    <text x="14" y="14">年間費用（円）</text><path d="M14 21v95h282" fill="none" stroke="#85998a"/>
    {series.map(r=><polyline key={r.label} points={r.points} fill="none" stroke={r.color} strokeDasharray={r.dash} strokeWidth={r.fn===total?3:2}/>)}
    <path d={`M${x(q)} 116V${y(total(q))}`} stroke="#85998a" strokeDasharray="2 3"/><Point x={x(q)} y={y(total(q))}/>
    <text x="296" y="133" textAnchor="end">発注量（個）</text>
    {series.map((r,i)=><g key={r.label} transform={`translate(${10+103*i},151)`}><path d="M0 0h15" stroke={r.color} strokeDasharray={r.dash} strokeWidth="2"/><text x="19" y="4">{r.label}</text></g>)}
  </svg>;
}
function StockBar({parts,labels,max,point}:{parts:number[];labels:string[];max:number;point:number}){
  const colors=["#215c47","#ae7437","#879f9b"];
  let offset=0;
  return <svg viewBox="0 0 320 99" role="img" aria-label={labels.join("・")+"の内訳"}>
    <text x="12" y="16">{max}個を基準に比較</text><rect x="12" y="29" width="296" height="18" fill="#e3e8de"/>
    {parts.map((n,i)=>{const start=offset;offset+=n;return <rect key={labels[i]} x={12+296*start/max} y="29" height="18" width={296*n/max} fill={colors[i]}/>;})}
    <Point x={12+296*point/max} y={48}/>
    {labels.map((label,i)=><g key={label} transform={`translate(${12+100*i},77)`}><rect y="-8" width="8" height="8" fill={colors[i]}/><text x="12">{label}</text></g>)}
  </svg>;
}
export default function InventoryExperiment({experiment}:{experiment:NonNullable<KeywordPlatform["inventory"]>}){
  const kind=experiment.kind;
  return <ExperimentShell story={stories[kind]} read={v=>{
    if(kind==="eoq") return {input:"1回の発注量",inputValue:fmt.format(v)+" 個",output:"年間総費用",outputValue:fmt.format(total(v))+" 円",graph:<CostPlot q={v}/>};
    if(kind==="reorder-point"){const demand=20*v;return {input:"調達リードタイム",inputValue:v.toFixed(1)+" 日",output:"発注点",outputValue:fmt.format(demand+40)+" 個",
      graph:<StockBar parts={[demand,40]} labels={["納期中の需要","安全在庫"]} max={200} point={demand+40}/>};}
    const quantity=Math.max(0,(7+3)*20+50-100-v);
    return {input:"発注残",inputValue:fmt.format(v)+" 個",output:"今回発注量",outputValue:fmt.format(quantity)+" 個",
      graph:<StockBar parts={[100,v,quantity]} labels={["現在庫","発注残","今回発注量"]} max={250} point={100+v}/>};
  }}/>;
}
