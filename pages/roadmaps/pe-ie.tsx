import { AtlasCorners } from "@/components/site/AtlasCorners";
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Link from "next/link";
import { RoadmapDialogue } from "@/components/roadmaps/RoadmapGuide";
import { SiteMeta } from "@/components/site/SiteMeta";
import { buildPeRoadmap } from "@/lib/roadmap-hub";
import { buildPeAnswerReviews } from "@/lib/pe-answer-reviews";
import hub from "./Roadmaps.module.css";
import styles from "./PeRoadmap.module.css";

export const getStaticProps: GetStaticProps<{steps:ReturnType<typeof buildPeRoadmap>; reviews:ReturnType<typeof buildPeAnswerReviews>}> = async () => ({
  props:{steps:buildPeRoadmap(), reviews:buildPeAnswerReviews()}
});

const title = "技術士（経営工学部門）合格ロードマップ";
export default function PeRoadmap({steps,reviews}:InferGetStaticPropsType<typeof getStaticProps>) {
  return <>
    <SiteMeta title={title} path="/roadmaps/pe-ie" description="一次試験の土台固めから二次筆記・口頭試問まで、4段階の学習手順と重要用語、過去問演習をたどります。" />
    <main id="main-content" className={hub.page}>
      <nav aria-label="パンくず" className={hub.crumb}><Link href="/">トップ</Link> / <Link href="/roadmaps">資格ロードマップ</Link> / 技術士（経営工学部門）</nav>
      <header className={styles.intro}>
        <h1>{title}</h1>
        <div className={styles.schedule}>
          <div><strong>通算目安：約1年半〜2年（年1回）</strong><small>二次試験の受験資格を満たす場合の例</small></div>
          <ol aria-label="受験スケジュール">{["11月 一次試験","翌年7月 二次筆記","12〜1月 口頭試験","3月 合格発表"].map(event=><li key={event}>{event}</li>)}</ol>
          <a href="https://www.engineer.or.jp/sub02/" target="_blank" rel="noopener noreferrer">公式の試験案内・最新日程（日本技術士会） ↗</a>
        </div>
      </header>
      <RoadmapDialogue management />
      <nav aria-label="学習ステップ" className={styles.timeline}><ol>
        {steps.map((s,i)=><li key={s.id}>
          <a href={"#"+s.id}><small>{s.badge}</small><strong>{s.title}</strong><span>{s.duration}</span></a>
          {i<steps.length-1 && <svg aria-hidden="true" viewBox="0 0 24 14"><path d="M1 5h13V1l9 6-9 6V9H1z" fill="#e2c15a" stroke="#846523"/></svg>}
        </li>)}
      </ol></nav>
      <div className={styles.cards}>
        {steps.map(s=><section key={s.id} id={s.id} tabIndex={-1} aria-labelledby={s.id+"-title"} className={styles.card}>
          <AtlasCorners kind="plate" />
          <header><b>{s.badge}</b><h2 id={s.id+"-title"}>{s.title}</h2><span>{s.duration}</span></header>
          <div className={styles.body}>
            <h3>勉強の進め方・手順</h3>
            <ol>{s.tasks.map(task=><li key={task}>{task}</li>)}</ol>
            <h3>重要キーワード</h3>
            <ul className={styles.pills}>{s.terms.map(t=><li key={t.href}><Link href={t.href}>{t.label}</Link></li>)}</ul>
            <h3>関連する道のり・ガイド</h3>
            <ul className={styles.links}>{s.links.map(l=><li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
          </div>
        </section>)}
      </div>
      <section className={styles.reviews} aria-labelledby="answer-reviews">
        <AtlasCorners kind="plate" />
        <header>
          <h2 id="answer-reviews">復元論文・過去問レビュー</h2>
          <p>実際の答案構成・課題抽出・リスク整理の書き方を、年度・科目別の復元論文とレビューで学べます。</p>
        </header>
        {reviews.map(group => <div className={styles.reviewGroup} key={group.label}>
          <h3>{group.label}</h3>
          {group.articles.length ? <ul>{group.articles.map(article =>
            <li key={article.href}><Link href={article.href}>{article.title}</Link></li>
          )}</ul> : <small>順次追加予定</small>}
        </div>)}
        <nav aria-label="技術士の演習とガイド" className={styles.reviewNav}>
          <Link href="/guides/engineer/practice">技術士の過去問演習へ</Link>
          <Link href="/guides/engineer">技術士ガイド一覧へ</Link>
        </nav>
      </section>
      <Link href="/roadmaps" className={styles.return}>◀ 資格マップ（全体一覧）へ戻る</Link>
    </main>
  </>;
}
