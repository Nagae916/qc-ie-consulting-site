import { PackagingMachine, type MachineState } from "./WorkshopSprite";
import styles from "./ReliabilityFigures.module.css";

export function Bulb({ lit }: { lit: boolean }) {
  return <svg viewBox="0 0 32 40" aria-hidden="true" focusable="false" shapeRendering="crispEdges">
    {lit && <path fill="#b57924" d="M15 0h2v4h-2zM2 11h4v2H2zM26 11h4v2h-4zM5 3h3v3H5zM24 3h3v3h-3z"/>}
    <path fill="#243e40" d="M11 6h10v2h4v4h2v10h-2v4h-3v5h-1v6h-3v2h-4v-2h-3v-6h-1v-5H7v-4H5V12h2V8h4z"/>
    <path fill={lit?"#ffe4a0":"#d4ded8"} d="M11 8h10v2h3v3h1v8h-2v4h-3v5h-8v-5H9v-4H7v-8h2v-3h2z"/>
    <path fill={lit?"#c08a37":"#75918a"} d="M11 18h3v2h4v-2h3v2h-2v7h-2v-6h-2v6h-2v-7h-2z"/>
    <path fill="#7fa69c" d="M13 32h6v2h-6zM14 36h4v1h-4z"/>
  </svg>;
}

function RepairFrames() {
  const labels = ["故障","修復中","運転再開"];
  const states = ["fault","repair","start"] as const;
  return <div className={styles.states}>{states.map((state,i)=><div key={state}><PackagingMachine state={state}/><span>{labels[i]}</span></div>)}</div>;
}

export default function MachineInterval({measure}:{measure:"mttr"|"mtbf"|"mttf"|"availability"}) {
  if(measure === "mttf") return <figure className={styles.plate} aria-label="同じ種類の電球3個">
    <figcaption className={styles.message}>同じ電球を3個試したら、1個あたり何時間使えたか。</figcaption>
    <div className={styles.bulbs}>{[1,2,3].map(id=><div key={id}><Bulb lit/><strong>{id}個目</strong></div>)}</div>
  </figure>;
  if(measure === "availability") return <figure className={`${styles.factory} ${styles.blueprint} ${styles.concept}`} aria-labelledby="availability-concept-title">
    <figcaption id="availability-concept-title">アベイラビリティを改善する2つのアプローチ</figcaption>
    <div className={styles.conceptStates}>
      <div><PackagingMachine state="running"/><strong>稼働</strong></div>
      <div><PackagingMachine state="repair"/><strong>停止・修復</strong></div>
    </div>
    <div className={styles.conceptBar} aria-hidden="true"><span/><span/></div>
    <p className={styles.conceptRatio}>必要な時間全体のうち、稼働の帯が占める割合がアベイラビリティ</p>
    <dl className={styles.levers}>
      <div><dt>故障の回数・頻度を減らす</dt><dd>壊れにくくして、故障1回あたりの稼働時間を伸ばす（MTBFを伸ばす）。</dd></div>
      <div><dt>復旧までの時間を短くする</dt><dd>直しやすくして、故障1回あたりの停止時間を短くする（MTTRを縮める）。</dd></div>
    </dl>
    <p>稼働時間が同じなら、復旧が早いほど停止が占める割合は小さくなります。修復時間が同じなら、故障まで長く動くほど、設備が使える割合は大きくなります。</p>
  </figure>;
  const repair = measure === "mttr";
  const states: [MachineState,string][] = repair
    ? [["fault","故障"],["repair","修復作業"],["start","運転再開"]]
    : [["start","運転再開"],["running","稼働中"],["fault","次の故障"]];
  return <figure className={styles.plate} aria-label={repair?"修復区間のイラスト":"稼働区間のイラスト"}>
    <figcaption className={styles.message}>{repair?"故障した設備を、再び使える状態に戻すまで。":"運転を再開した設備が、次に故障するまで。"}</figcaption>
    {repair ? <RepairFrames/> : <div className={styles.states}>{states.map(([state,label])=><div key={state}><PackagingMachine state={state}/><span>{label}</span></div>)}</div>}
    <div className={styles.bracket} aria-hidden="true"/>
    <div className={styles.interval}>{repair?"修復に要した時間":"故障までの稼働時間"}</div>
    <p className={styles.mean}>{repair?"1件ごとの修復時間を平均した値（MTTR）":"故障1件ごとの稼働時間を平均した値（MTBF）"}</p>
  </figure>;
}
