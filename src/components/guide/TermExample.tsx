import styles from "./ReliabilityFigures.module.css";

type Topic = "control-chart" | "qfd" | "qfd-robot" | "bom";
const captions: Record<Topic, string> = {
  "control-chart": "キャップを毎回100個調べる。ひびがある個数が、いつもと違うのは何回目か。",
  qfd: "洗面ボウルの掃除を始めるまでの手間は、何を数えると分かるか。",
  "qfd-robot": "家具の下を掃除したい。設計で、どの寸法を見るか。",
  bom: "台車を3台作る。車輪に使う軸受はいくつ要るか。",
};

function Sprite({topic}: {topic:Topic}) {
  return <svg viewBox="0 0 48 36" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
    {topic==="control-chart" ? <>
      <path fill="#243e40" d="M3 11h42v19H3zM10 3h28v8H10z"/>
      <path fill="#7fa69c" d="M5 14h38v13H5z"/><path fill="#e2ead8" d="M13 5h22v4H13z"/>
      <path fill="#243e40" d="M9 18h7v5H9zM20 18h7v5h-7zM31 18h7v5h-7z"/>
      <path fill="#dedab8" d="M10 19h5v3h-5zM21 19h5v3h-5z"/><path fill="#a84f33" d="M32 19h5v3h-5z"/>
    </> : topic==="qfd" ? <>
      <path fill="#243e40" d="M16 3h16v5h3v22h-3v3H16v-3h-3V8h3z"/>
      <path fill="#7fa69c" d="M17 10h14v18H17z"/><path fill="#e9c784" d="M17 4h14v4H17z"/>
      <path fill="#dce8d9" d="M18 13h4v11h-4z"/><path fill="#d7a75f" d="M17 29h14v2H17z"/>
    </> : topic==="qfd-robot" ? <>
      <path fill="#243e40" d="M13 11h22v3h6v4h3v9h-3v3h-6v2H13v-2H7v-3H4v-9h3v-4h6z"/>
      <path fill="#9bbcb0" d="M14 13h20v3h6v3h2v6h-4v3H10v-3H6v-6h2v-3h6z"/>
      <path fill="#243e40" d="M19 18h10v2H19zM16 25h16v2H16z"/><path fill="#d7a75f" d="M34 21h4v2h-4z"/>
    </> : <>
      <path fill="#243e40" d="M5 4h11v3H9v15h33v7h-3v4h-6v-4H15v4H9v-4H5z"/>
      <path fill="#7fa69c" d="M7 5h8v1H8v18h32v3H7z"/>
      <path fill="#eac782" d="M12 13h24v8H12z"/><path fill="#c1d3cb" d="M10 30h4v2h-4zM34 30h4v2h-4z"/>
    </>}
  </svg>;
}

const counts = [8,10,7,11,9,21];
const chartY = (n:number) => 100-n*4;

function CapChart() {
  return <figure className={styles.chart}>
    <figcaption>樹脂製キャップの抜取検査｜ひびのある個数（個）</figcaption>
    <div className={styles.chartExample}><Sprite topic="control-chart"/><span>毎回100個を検査。6回目はひびのあるキャップが21個で、上側管理限界の19個を超えます。</span></div>
    <div className={styles.chartBody}>
      <div className={styles.plot} role="img" aria-label="ひびのあるキャップは検査順に8、10、7、11、9、21個。6回目だけ上側管理限界19個を超えています。">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {[1,10,19].map(n=><path key={n} d={`M0 ${chartY(n)}H100`} fill="none" stroke={n===10?"#639287":"#945036"} strokeWidth="1" strokeDasharray={n===10?undefined:"3 3"} vectorEffect="non-scaling-stroke"/>)}
          <polyline points={counts.map((n,i)=>`${(i+.5)*100/counts.length},${chartY(n)}`).join(" ")} fill="none" stroke="#285f52" strokeWidth="2" vectorEffect="non-scaling-stroke"/>
        </svg>
        {[19,10,1].map(n=><span className={styles.tick} key={n} style={{top:chartY(n)+"%"}}>{n}</span>)}
        {counts.map((n,i)=><span className={styles.marker} key={i} data-signal={n>19} style={{top:chartY(n)+"%",left:(i+.5)*100/counts.length+"%"}}/>)}
      </div>
      <div className={styles.chartSteps}>{counts.map((n,i)=><span key={i}>{i+1}</span>)}</div>
    </div>
    <div className={styles.chartLegend}>検査の回（横軸） ／ 破線：管理限界 1・19個 ／ 中心線：10個</div>
  </figure>;
}

export default function TermExample({topic, diagram=false, compact=false}:{topic:Topic;diagram?:boolean;compact?:boolean}) {
  if (diagram && topic==="control-chart") return <CapChart/>;
  if (compact) return <span className={styles.inlineSprite}><Sprite topic={topic}/></span>;
  return <figure className={styles.plate}>
    <figcaption className={styles.chartExample}><Sprite topic={topic}/><span className={styles.message}>{captions[topic]}</span></figcaption>
  </figure>;
}
