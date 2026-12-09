import Link from "next/link";
import { DomainIcon } from "@/components/site/DomainIcon";
import type { RoadmapAxisData } from "@/lib/roadmap-hub";
import styles from "./RoadmapAxis.module.css";

export function RoadmapAxis({axis:a, showHubLink=false}: {axis:RoadmapAxisData; showHubLink?:boolean}) {
  return <section id={a.certId} tabIndex={-1} aria-labelledby={"title-"+a.certId} className={styles.axis}>
        <header><p>0{a.number} ／ {a.axis}</p><h2 id={"title-"+a.certId}>{a.title}</h2><small>収録 {a.count}語</small></header>
        <ol className={styles.flow} style={ {gridTemplateColumns:`repeat(${a.levels.length}, minmax(0, 1fr))`} }>
          {a.levels.map((s,j)=><li key={s.level} className={styles.stage}>
            <div className={styles.step}><b>{j===a.levels.length-1?"GOAL":"STEP "+(j+1)}</b><small>収録 {s.count}語</small></div>
            <h3>{s.level}</h3><p>{s.focus}</p>
            <h4>重要用語</h4><ul className={styles.nodes}>{s.terms.map(t=><li key={t.termId}>{t.href?<a href={t.href}>{t.label}</a>:<span>{t.label} <small>準備中</small></span>}</li>)}</ul>
            {s.related.length>0&&<details><summary>関連する収録用語（{s.related.length}）</summary><ul className={styles.nodes}>{s.related.map(t=><li key={t.href}><a href={t.href}>{t.label}</a></li>)}</ul></details>}
            <div className={styles.paths}>{s.paths.map(q=><a href={q.href} key={q.href}><DomainIcon domain={q.domain} size={20}/>{q.label}</a>)}</div>
          </li>)}
        </ol>
        {a.guides.length>0&&<div className={styles.guides}><b>関連ガイド</b>{a.guides.map(g=><a key={g.href} href={g.href}>{g.label}</a>)}</div>}
        {a.dsGuide&&<aside className={styles.preview}><small>準備中 ／ Coming Soon</small><h3>DS検定（データサイエンティスト検定）</h3><p>別資格の参考ガイド：<a href={a.dsGuide.href}>{a.dsGuide.label}</a></p></aside>}
        {showHubLink && <Link className={styles.hubLink} href="/roadmaps">全4軸の資格ロードマップ一覧を見る →</Link>}
      </section>;
}
