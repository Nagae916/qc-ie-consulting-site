import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";
import { SiteMeta } from "@/components/site/SiteMeta";
import { DomainIcon } from "@/components/site/DomainIcon";
import { mascotExpression } from "@/lib/mascot-expression";
import { learningAreas } from "@/data/n-ie-lab";
import { buildRoadmapHub, type RoadmapHub } from "@/lib/roadmap-hub";
import styles from "./Roadmaps.module.css";

export const getStaticProps: GetStaticProps<RoadmapHub> = async () => ({props:buildRoadmapHub()});

function DialogueTurn({speaker, expression, children}: {
  speaker: Parameters<typeof mascotExpression>[0];
  expression: Parameters<typeof mascotExpression>[1];
  children: ReactNode;
}) {
  return <div className={styles.turn} data-speaker={speaker}>
    <div className={styles.portrait}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={mascotExpression(speaker, expression)} alt="" width={96} height={96} />
      <span>{speaker === "kyu" ? "キュー" : "アイ"}</span>
    </div>
    <p className={styles.bubble}>{children}</p>
  </div>;
}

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
      <nav aria-label="パンくず" className={styles.crumb}><Link href="/">トップ</Link> / 資格ロードマップ</nav>
      <h1>資格ロードマップ</h1>
      <div className={'torinome-frame '+styles.window}>
        <DialogueTurn speaker="kyu" expression="worry">資格の勉強を始めたいんだけど、いきなり2級や1級から受けてもいいのかな？どの資格から手をつければいいか迷っちゃうキュ…</DialogueTurn>
        <DialogueTurn speaker="ai" expression="idea"><strong>まずは自分の実務に近い軸を選んで、基礎（3級レベル）から土台を固めるのが近道だよ。</strong> 受験する級が2級からでも、基本用語やデータの見方を飛ばすと応用でつまずきやすいんだ。各ステップの重要用語から現場の「道のり」へつなげて学んでいこう。</DialogueTurn>
        <DialogueTurn speaker="kyu" expression="happy">なるほど！今の仕事に近い軸から始めて、基礎→応用へと一歩ずつ地図を広げていけばいいんだね！</DialogueTurn>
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
      <section className={styles.practice} aria-labelledby="practice-guides">
        <h2 id="practice-guides">実践演習・試験対策ガイド一覧</h2>
        <ul>{learningAreas.map(area=><li key={area.href}><Link href={area.href}>{area.title}</Link></li>)}
          <li><Link href="/guides/engineer/practice">技術士の実践演習</Link></li>
          <li><Link href="/guides/engineer/learning-map">ものづくり全体の学習マップ</Link></li>
        </ul>
        <h3 id="tes">TESの学習を、品質と評価へつなげる</h3>
        <ul><li><Link href="/cases/third-party-testing-validity">外部試験結果の妥当性</Link></li>
          <li><Link href="/guides/engineer/lca">LCA</Link></li><li><Link href="/guides/engineer/green-procurement">グリーン調達</Link></li></ul>
      </section>
      <Link className={styles.back} href="/themes">4テーマを見る</Link>
    </main>
  </>;
}
