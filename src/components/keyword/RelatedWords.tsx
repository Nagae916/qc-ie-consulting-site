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
  const [,first,second,third,href] = row;
  let summary=first,input=second,scene=third;
  if (!headings) {
    summary=second+"（"+third+"）"; input=inputs[href!]!; scene=first;
  } else if (headings[1]==="発注タイミング") {
    summary=headings[1]+"："+first+" ／ "+headings[2]+"："+second; input=inputs[href!]!;
  } else if (headings[0]==="代表値") {
    summary=first+" ／ "+headings[2]+"："+second;
    input=href ? "データの尺度水準" : "観測データ";
  }
  return <><p>{summary}</p><dl>{[["インプット",input],["活用シーン",scene]].map(([label,value])=>
    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></>;
}
export function RelatedWords({lesson,current}:{lesson:KeywordPlatform;current:string}) {
  const rows=lesson.comparison;
  if (!rows) return null;
  const own=rows.filter(row=>row[4]===current || (lesson.workbench==="mean-median-mode" && row[4]===null));
  const others=rows.filter(row=>!own.includes(row));
  return <section className={styles.words} aria-label="関連ワードをチェック">
    <h3>関連ワードをチェック</h3><ul>
      {!!own.length && <li data-current aria-current="page"><h4>{lesson.term}<small>いま学んでいる用語</small></h4>
        {own.map(row=><div key={row[0]}>{own.length>1 && <strong>{row[0]}</strong>}<Reading row={row} headings={lesson.tableHeadings}/></div>)}</li>}
      {others.map(row=><li key={row[0]}><h4>{row[4] ? <Link href={row[4]}><span aria-hidden="true">↗</span> {row[0]}</Link> : row[0]}</h4>
        <Reading row={row} headings={lesson.tableHeadings}/></li>)}
    </ul>
  </section>;
}
