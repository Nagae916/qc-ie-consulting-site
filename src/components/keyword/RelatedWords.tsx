import Link from "next/link";
import type { KeywordPlatform } from "@/data/keyword-platform";
import styles from "./RelatedWords.module.css";

type Row = NonNullable<KeywordPlatform["comparison"]>[number];
// These comparison families originally describe units or output quantities, not inputs.
const inputs: Record<string,string> = {
  "/guides/qc/mttf":"故障までの使用時間", "/guides/qc/mtbf":"故障間の稼働時間",
  "/guides/qc/mttr":"復旧までの修理時間", "/guides/qc/availability":"MTBF・MTTR",
  "/guides/engineer/reorder-point":"1日需要量・リードタイム・安全在庫",
  "/guides/engineer/periodic-review":"発注間隔・リードタイム・予測需要・現在在庫・発注残",
  "/guides/engineer/eoq":"年間需要量・発注費・保管費", "/guides/engineer/abc-analysis":"年間出荷金額・使用金額の累積比",
};
function Reading({row,headings}:{row:Row;headings?:KeywordPlatform["tableHeadings"]}) {
  const [name,first,second,third,href] = row;
  let summary=first,input=second,scene=third;
  if (!headings) {
    summary=second+"（"+third+"）"; input=inputs[href!]!; scene=first;
  } else if (headings[1]==="発注タイミング") {
    summary=headings[1]+"："+first+" ／ "+headings[2]+"："+second; input=inputs[href!]!;
  } else if (headings[0]==="代表値") {
    summary=first+" ／ "+headings[2]+"："+second;
    input=href ? "データの尺度水準" : "観測データ";
  } else if (headings[1]==="主な役割" || headings[1]==="測るもの") {
    input=headings[2]+"："+second;
  } else if (headings[1]==="計算の割り算") {
    summary=first+" ／ "+headings[2]+"："+second;
    input=name.startsWith("範囲") ? "最大値と最小値" : "各観測値と平均の差";
  } else if (headings[1]==="計算の考え方") {
    summary=first+" ／ "+headings[2]+"："+second;
    input=name.startsWith("標準偏差") ? "観測データ（平均からの偏差）" : name.startsWith("SN比") ? "信号（平均）とノイズ（ばらつき）" : "平均値・標準偏差";
  } else if (headings[1]==="見える特徴") {
    summary=first+" ／ "+headings[2]+"："+second;
    input=name==="散布図" ? "2変数のペアデータ" : "観測データ";
  } else if (headings[0]==="対策の優先順位") {
    summary=headings[3]+"："+third;
    input="特定した危険源とリスク評価";
    scene=second;
  } else if (headings[0]==="分布の形状タイプ") {
    summary=first+" ／ "+headings[2]+"："+second;
    input="計量値データ・規格線（LSL/USL）";
    scene=third;
  } else if (headings[0]==="評価軸・関連手法") {
    summary=headings[3]+"："+third;
    input=first;
    scene=second;
  }
  return <><p>{summary}</p><dl>{[["インプット",input],["活用シーン",scene]].map(([label,value])=>
    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></>;
}
export function RelatedWords({lesson,current}:{lesson:KeywordPlatform;current:string}) {
  const rows=lesson.comparison;
  if (!rows) return null;
  const own=rows.filter(row=>row[4]===current || (lesson.workbench==="mean-median-mode" && row[4]===null));
  const others=rows.filter(row=>!own.includes(row));
  const priorityMode=lesson.tableHeadings?.[0]==="対策の優先順位";
  const showOwnLabel=own.length>1 || lesson.tableHeadings?.[0]==="分布の形状タイプ";
  return <section className={styles.words} aria-label="関連ワードをチェック">
    <h3>関連ワードをチェック</h3><ul>
      {!!own.length && <li data-current aria-current="page"><h4>{lesson.term}<small>いま学んでいる用語</small></h4>
        {own.map(row=><div key={row[0]}>{showOwnLabel && <strong>{row[0]}</strong>}<Reading row={row} headings={lesson.tableHeadings}/></div>)}</li>}
      {others.map(row=>{
        const title=priorityMode ? row[0]+"："+row[1] : row[0];
        return <li key={row[0]}><h4>{row[4] ? <Link href={row[4]}><span aria-hidden="true">↗</span> {title}</Link> : title}</h4>
          <Reading row={row} headings={lesson.tableHeadings}/></li>;
      })}
    </ul>
  </section>;
}
