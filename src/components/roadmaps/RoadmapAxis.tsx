import type { ReactNode } from "react";
import Link from "next/link";
import { DomainIcon } from "@/components/site/DomainIcon";
import type { RoadmapAxisData } from "@/lib/roadmap-hub";
import styles from "./RoadmapAxis.module.css";

export function RoadmapAxis({axis:a, showHubLink=false, children}: {axis:RoadmapAxisData; showHubLink?:boolean; children?:ReactNode}) {
  const number = <span className={styles.number}>{String(a.number).padStart(2,"0")}</span>;
  const label = <span className={styles.label}>{a.axis}</span>;
  const flow = (
    <ol className={styles.flow} style={ {gridTemplateColumns:`repeat(${a.levels.length}, minmax(0, 1fr))`} }>
      {a.levels.map((s,j)=><li key={s.level} className={styles.stage}>
        <div className={styles.step}><b>{showHubLink && j===a.levels.length-1?"GOAL":"STEP "+(j+1)}</b></div>
        <h3>{s.level}</h3><p>{s.focus}</p>
        <h4>重要用語</h4><ul className={styles.nodes}>{s.terms.map(t=><li key={t.termId}>{t.href?<a href={t.href}>{t.label}</a>:<span>{t.label} <small>準備中</small></span>}</li>)}</ul>
        <div className={styles.paths}>{s.paths.map(q=><a href={q.href} key={q.href}><DomainIcon domain={q.domain} size={20}/>{q.label}</a>)}</div>
      </li>)}
    </ol>
  );

  if (showHubLink) {
    return <section id={a.certId} tabIndex={-1} aria-labelledby={"title-"+a.certId} className={styles.axis}>
      <header className={styles.heading}>{number}<h2 id={"title-"+a.certId}>{a.title}</h2>{label}</header>
      {flow}
      <Link className={styles.hubLink} href="/roadmaps">全4軸の資格ロードマップ一覧を見る →</Link>
    </section>;
  }

  return <details id={a.certId} className={styles.paper}>
    <summary>
      <h2 className={styles.heading} id={"title-"+a.certId}>
        {number}
        <span>{a.title.split(/(?<=・)|(?=（)/).map(part => <span className={styles.phrase} key={part}>{part}</span>)}</span>
        {label}
      </h2>
    </summary>
    {flow}
    {children}
  </details>;
}
