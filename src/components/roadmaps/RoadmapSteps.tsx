import Link from "next/link";
import type { ReactNode } from "react";
import { AtlasCorners } from "@/components/site/AtlasCorners";
import styles from "../../../pages/roadmaps/PeRoadmap.module.css";

type Reference = {href:string; label:string};
type Step = {
  id:string; badge:string; title:string; scope:string; duration:string;
  tasks:readonly {heading:string | string[]; detail:string}[];
  terms:readonly {href:string|null; label:string}[]; links:readonly Reference[];
  practice?: Reference;
};

function CertificateTitle({title}:{title:string}) {
  const colon = title.indexOf("：") + 1;
  return <><span className={styles.phrase}>{title.slice(0,colon)}</span><wbr/><span className={styles.theme}>
    {title.slice(colon).split(/(?<=[・との])/u).filter(Boolean).map(part =>
      <span key={part} className={styles.phrase}>{part}</span>)}
  </span></>;
}

export function RoadmapSteps({steps, compactTimeline=false, supplements}:{
  steps: readonly Step[];
  compactTimeline?: boolean;
  supplements?: Readonly<Record<string, ReactNode>>;
}) {
  return <>
      <nav aria-label="学習ステップ" className={styles.timeline} data-compact={compactTimeline || undefined}><ol>
        {steps.map((s)=><li key={s.id}>
          <a href={"#"+s.id}><small>{s.badge}</small><strong>{compactTimeline ? <CertificateTitle title={s.title}/> : <>{s.title}<em>{s.scope}</em></>}</strong>{!compactTimeline && <span>{s.duration}</span>}</a>
        </li>)}
      </ol></nav>
      <div className={styles.cards} data-compact={compactTimeline || undefined}>
        {steps.map(s=><section key={s.id} id={s.id} tabIndex={-1} aria-labelledby={s.id+"-title"} className={styles.card}>
          <AtlasCorners kind="plate" />
          <header id={s.id === "essay" ? "written" : undefined}><b>{s.badge}</b><h2 id={s.id+"-title"}>{compactTimeline ? <CertificateTitle title={s.title}/> : <>{s.title}<em>{s.scope}</em></>}</h2><span>目安：{s.duration}</span></header>
          <div className={styles.body}>
            <h3>学習の進め方</h3>
            <ol>{s.tasks.map(({ heading, detail }) =>
              <li key={typeof heading === "string" ? heading : heading.join("")}><div><strong>{typeof heading === "string" ? heading : heading.map(part =>
                <span className={styles.phrase} key={part}>{part}</span>)}</strong><p>{detail}</p></div></li>
            )}</ol>
            <h3>重要キーワード</h3>
            <ul className={styles.pills}>{s.terms.map(t=><li key={t.href ?? t.label}>
              {t.href ? <Link href={t.href}>{t.label}</Link> : <span>{t.label} <small>準備中</small></span>}
            </li>)}</ul>
            <h3>関連する学習ステップ</h3>
            <ul className={styles.links}>{s.links.map(l=><li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
            {s.practice && <>
              <h3>練習問題</h3>
              <ul className={styles.links}><li><Link href={s.practice.href}>{s.practice.label}</Link></li></ul>
            </>}
            {supplements?.[s.id]}
          </div>
        </section>)}
      </div>
  </>;
}
