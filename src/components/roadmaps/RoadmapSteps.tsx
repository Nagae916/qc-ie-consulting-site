import type { CSSProperties } from "react";
import Link from "next/link";
import { AtlasCorners } from "@/components/site/AtlasCorners";
import styles from "../../../pages/roadmaps/PeRoadmap.module.css";

type Reference = {href:string; label:string};
type Step = {
  id:string; badge:string; title:string; scope:string; duration:string;
  tasks:readonly {heading:string; detail:string}[];
  terms:readonly Reference[]; links:readonly Reference[];
};

export function RoadmapSteps({steps, compactTimeline=false}:{steps:readonly Step[]; compactTimeline?:boolean}) {
  return <>
      <nav aria-label="学習ステップ" className={styles.timeline} data-compact={compactTimeline || undefined} style={{"--step-count":compactTimeline && steps.length === 4 ? 2 : steps.length} as CSSProperties}><ol>
        {steps.map((s,i)=><li key={s.id}>
          <a href={"#"+s.id}><small>{s.badge}</small><strong>{s.title}<em>{s.scope}</em></strong>{!compactTimeline && <span>{s.duration}</span>}</a>
          {i<steps.length-1 && <svg aria-hidden="true" viewBox="0 0 24 14"><path d="M1 5h13V1l9 6-9 6V9H1z" fill="#e2c15a" stroke="#846523"/></svg>}
        </li>)}
      </ol></nav>
      <div className={styles.cards}>
        {steps.map(s=><section key={s.id} id={s.id} tabIndex={-1} aria-labelledby={s.id+"-title"} className={styles.card}>
          <AtlasCorners kind="plate" />
          <header id={s.id === "essay" ? "written" : undefined}><b>{s.badge}</b><h2 id={s.id+"-title"}>{s.title}<em>{s.scope}</em></h2><span>目安：{s.duration}</span></header>
          <div className={styles.body}>
            <h3>学習の進め方</h3>
            <ol>{s.tasks.map(({ heading, detail }) =>
              <li key={heading}><div><strong>{heading}</strong><p>{detail}</p></div></li>
            )}</ol>
            <h3>重要キーワード</h3>
            <ul className={styles.pills}>{s.terms.map(t=><li key={t.href}><Link href={t.href}>{t.label}</Link></li>)}</ul>
            <h3>関連する学習ステップ・ガイド</h3>
            <ul className={styles.links}>{s.links.map(l=><li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
          </div>
        </section>)}
      </div>
  </>;
}
