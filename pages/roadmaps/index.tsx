import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SiteMeta } from "@/components/site/SiteMeta";
import { DomainIcon } from "@/components/site/DomainIcon";
import { mascotExpression } from "@/lib/mascot-expression";
import { buildRoadmapHub, type RoadmapHub } from "@/lib/roadmap-hub";
import styles from "./Roadmaps.module.css";

export const getStaticProps: GetStaticProps<RoadmapHub> = async () => ({props:buildRoadmapHub()});

export default function Roadmaps({axes,dsGuide}: InferGetStaticPropsType<typeof getStaticProps>) {
  const [current,setCurrent] = useState("");
  useEffect(() => {
    const read = () => setCurrent(location.hash.slice(1));
    read();
    window.addEventListener("hashchange",read);
    return () => window.removeEventListener("hashchange",read);
  },[]);
  return <>
    <SiteMeta title="資格ロードマップ" path="/roadmaps" description="品質管理・生産・統計・経営工学の4軸から、資格の段階に合わせて重要用語と学習の道のりをたどります。" />
    <main id="main-content" className={styles.page}>
      <nav aria-label="パンくず" className={styles.crumb}><Link href="/">トップ</Link> ／ <Link href="/learn">資格学習</Link> ／ 資格ロードマップ</nav>
      <h1>資格ロードマップ</h1>
      <div className={'torinome-frame '+styles.window}>
        <div>{/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mascotExpression("kyu","worry")} alt="キュー" width="44" height="44" /><p>今の仕事に近い資格から始めたいキュ。どの用語を学べばいいキュ？</p></div>
        <div>{/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mascotExpression("ai","idea")} alt="アイ" width="44" height="44" /><p>学びたい軸を選ぶピヨ。級・試験ごとに、重要用語から現場の「道のり」へ進めるピヨよ。</p></div>
      </div>
      <nav className={styles.axes} aria-label="学習軸">
        {axes.map((a,i)=><a key={a.certId} className={current===a.certId?"torinome-frame":undefined} href={"#"+a.certId} aria-current={current===a.certId?"location":undefined}>
          <span>0{i+1}</span>{a.axis}<small>{a.count}語</small></a>)}
      </nav>
      {axes.map((a,i)=><section key={a.certId} id={a.certId} tabIndex={-1} aria-labelledby={"title-"+a.certId} className={styles.axis}>
        <header><p>0{i+1} ／ {a.axis}</p><h2 id={"title-"+a.certId}>{a.title}</h2><small>収録 {a.count}語</small></header>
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
        {a.certId==="toukei-2"&&<aside className={styles.preview}><small>準備中 ／ Coming Soon</small><h3>DS検定（データサイエンティスト検定）</h3><p>別資格の参考ガイド：<a href={dsGuide.href}>{dsGuide.label}</a></p></aside>}
      </section>)}
      <Link className={styles.back} href="/learn">← 資格学習へ戻る</Link>
    </main>
  </>;
}
