import Link from "next/link";
import type { KeywordPlatform } from "@/data/keyword-platform";
import styles from "./RelatedWords.module.css";

type Row = NonNullable<KeywordPlatform["comparison"]>[number];
// These comparison families describe timing and quantities, not inputs.
const inputs: Record<string,string> = {
  "/guides/engineer/reorder-point":"1日需要量・リードタイム・安全在庫",
  "/guides/engineer/periodic-review":"発注間隔・リードタイム・予測需要・現在在庫・発注残",
  "/guides/engineer/eoq":"年間需要量・発注費・保管費", "/guides/engineer/abc-analysis":"年間出荷金額・使用金額の累積比",
};
function Reading({row,headings}:{row:Row;headings?:KeywordPlatform["tableHeadings"]}) {
  const [name,first,second,third,href] = row;
  let summary=first,input=second,scene=third;
  if (headings?.[1]==="発注タイミング") {
    summary=headings[1]+"："+first+" ／ "+headings[2]+"："+second; input=inputs[href!]!;
  } else if (headings?.[0]==="代表値") {
    summary=first+" ／ "+headings[2]+"："+second;
    input=href ? "データの尺度水準" : "観測データ";
  } else if (headings?.[1]==="主な役割" || headings?.[1]==="測るもの") {
    input=headings[2]+"："+second;
  } else if (headings?.[1]==="計算の割り算") {
    summary=first+" ／ "+headings[2]+"："+second;
    input=name.startsWith("範囲") ? "最大値と最小値" : "各観測値と平均の差";
  } else if (headings?.[1]==="計算の考え方") {
    summary=first+" ／ "+headings[2]+"："+second;
    input=name.startsWith("標準偏差") ? "観測データ（平均からの偏差）" : name.startsWith("SN比") ? "信号（平均）とノイズ（ばらつき）" : "平均値・標準偏差";
  } else if (headings?.[1]==="見える特徴") {
    summary=first+" ／ "+headings[2]+"："+second;
    input=name==="散布図" ? "2変数のペアデータ" : "観測データ";
  } else if (headings?.[0]==="対策の優先順位") {
    summary=headings[3]+"："+third;
    input="特定した危険源とリスク評価";
    scene=second;
  } else if (headings?.[0]==="分布の形状タイプ") {
    summary=first+" ／ "+headings[2]+"："+second;
    input="計量値データ・規格線（LSL/USL）";
    scene=third;
  } else if (headings?.[0]==="評価軸・関連手法") {
    summary=headings[3]+"："+third;
    input=first;
    scene=second;
  }
  return <><p>{summary}</p><dl>{[["インプット",input],["活用シーン",scene]].map(([label,value])=>
    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></>;
}

function AvailabilityTerms() {
  return <section className={styles.words} aria-labelledby="comparison-title">
    <h3 id="comparison-title">指標の成り立ちと混同しやすい用語</h3>
    <div className={styles.comparison}>
      <div>
        <h4>アベイラビリティを構成する2つの指標</h4>
        <p>アベイラビリティは <strong>MTBF ÷ (MTBF + MTTR)</strong> で決まる</p>
        <dl className={styles.terms}>
          <div>
            <dt><Link href="/guides/qc/mtbf">MTBF（平均故障間隔）</Link></dt>
            <dd>修理して繰り返し使える設備が、次の故障まで動き続ける平均時間（長いほど良い）</dd>
          </div>
          <div>
            <dt><Link href="/guides/qc/mttr">MTTR（平均修復時間）</Link></dt>
            <dd>故障してから復旧するまでの平均時間（短いほど良い）</dd>
          </div>
        </dl>
      </div>
      <div>
        <h4>混同しやすい似た用語</h4>
        <dl className={styles.terms}>
          <div>
            <dt><Link href="/guides/qc/mttf">MTTF（平均故障時間）</Link></dt>
            <dd>修理しない前提の部品や製品が故障するまでの平均時間（修理を前提とするMTBFとは対象が異なる）</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>;
}

export function RelatedWords({lesson,current}:{lesson:KeywordPlatform;current:string}) {
  if (lesson.workbench === "mttr") return <section className={styles.words} aria-labelledby="comparison-title">
    <h3 id="comparison-title">指標の成り立ちと混同しやすい用語</h3>
    <div className={styles.comparison}>
      <div>
        <h4>MTTRとセットで捉える指標</h4>
        <dl className={styles.terms}>
          <div>
            <dt><Link href="/guides/qc/mtbf">MTBF（平均故障間隔）</Link></dt>
            <dd>次の故障まで動き続ける平均時間。MTTRと組み合わせてアベイラビリティが決まる</dd>
          </div>
          <div>
            <dt><Link href="/guides/qc/availability">アベイラビリティ</Link></dt>
            <dd><strong>MTBF ÷ (MTBF + MTTR)</strong> で求まる稼働率。MTTRを縮めるほど100%に近づく</dd>
          </div>
        </dl>
      </div>
      <div>
        <h4>混同しやすい似た用語</h4>
        <dl className={styles.terms}>
          <div>
            <dt><Link href="/guides/qc/mttf">MTTF（平均故障時間）</Link></dt>
            <dd>修理しない前提の部品・製品が故障するまでの平均時間（修理を前提とするMTTR・MTBFとは対象が異なる）</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>;
  if (lesson.simulator?.formulaId === "availability") return <AvailabilityTerms />;

  // The three measures taught together on mean-median-mode have no individual URLs.
  const others = lesson.comparison?.filter(row =>
    row[4] !== current && !(lesson.workbench === "mean-median-mode" && row[4] === null)
  );
  if (!others?.length) return null;
  const priorityMode = lesson.tableHeadings?.[0] === "対策の優先順位";
  return <section className={styles.words} aria-labelledby="comparison-title">
    <h3 id="comparison-title">比べやすい・混同しやすい用語</h3>
    <ul>
      {others.map(row => {
        const title = priorityMode ? row[0] + "：" + row[1] : row[0];
        return <li key={row[0]}>
          <h4>{row[4] ? <Link href={row[4]}>{title}</Link> : title}</h4>
          <Reading row={row} headings={lesson.tableHeadings} />
        </li>;
      })}
    </ul>
  </section>;
}
