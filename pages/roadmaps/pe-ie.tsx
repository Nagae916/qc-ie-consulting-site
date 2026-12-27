import { RoadmapSteps } from "@/components/roadmaps/RoadmapSteps";
import { WrittenFocus, OralFocus } from "@/components/guide/PeExamFocus";
import { AtlasCorners } from "@/components/site/AtlasCorners";
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Link from "next/link";
import { RoadmapIntro } from "@/components/roadmaps/RoadmapGuide";
import { SiteMeta } from "@/components/site/SiteMeta";
import { buildPeRoadmap } from "@/lib/roadmap-hub";
import { buildPeAnswerReviews } from "@/lib/pe-answer-reviews";
import hub from "./Roadmaps.module.css";
import styles from "./PeRoadmap.module.css";

export const getStaticProps: GetStaticProps<{steps:ReturnType<typeof buildPeRoadmap>; reviews:ReturnType<typeof buildPeAnswerReviews>}> = async () => ({
  props:{steps:buildPeRoadmap(), reviews:buildPeAnswerReviews()}
});

const title = "技術士（経営工学部門）の学習ロードマップ";
export default function PeRoadmap({steps,reviews}:InferGetStaticPropsType<typeof getStaticProps>) {
  return <>
    <SiteMeta title={title} path="/roadmaps/pe-ie" description="一次試験の基礎固め、業務の棚卸し、論述対策、口頭試験対策の4ステップを、実際の復元論文とともにたどります。" />
    <main id="main-content" className={hub.page}>
      <RoadmapIntro title={title}
        kyu={["「技術士（経営工学部門）って、すごく難しそうな上位資格だキュ……」","一次試験に二次筆記、口頭試問まであって、全体像がつかめないキュ！"]}
        ai={["「設計・生産・物流・品質・経営を丸ごと俯瞰して課題を解く、総合職の資格ピヨ！」","いきなり全部を完璧にする必要はないピヨ。まずは一次試験の基礎から二次・口頭試問までの流れを押さえて、今ある現場経験を一つずつ整理していくピヨ！"]}
      />
      <section className={styles.schedule} aria-labelledby="exam-schedule">
        <h2 id="exam-schedule">試験スケジュール例<span>（年1回）</span></h2>
        <ol aria-label="受験スケジュール">{["11月 一次試験","翌年4月 二次申込","7月 二次筆記（直後に復元論文）","12〜1月 口頭試験","3月 合格発表"].map(event=><li key={event}>{event}</li>)}</ol>
        <p>通算学習期間の目安：約1年半〜2年</p>
        <a href="https://www.engineer.or.jp/sub02/" target="_blank" rel="noopener noreferrer">▶ 公式の試験案内・最新日程はこちら（日本技術士会）</a>
      </section>
      <p className={styles.strategy}>
        <Link href="/guides/engineer/study-strategy#pe-competencies">STEP 0　技術士に求められる8つの力（コンピテンシー）</Link>
        <Link href="/guides/engineer/study-strategy">一次から二次筆記合格までの勉強法と知識整理の型</Link>
        <span>令和8年度の筆記合格まで、いつ何に取り組んだかを紹介します。</span>
        <span><Link href="/guides/engineer/study-strategy#official-references">修習ガイドブック第3.1版・公式一次資料</Link></span>
      </p>
      <p className={styles.strategy}>
        <Link href="/guides/engineer/basic-practice">技術士一次・経営工学｜基礎演習（全27テーマ）</Link>
      </p>
      <RoadmapSteps steps={steps} supplements={{
        essay: <WrittenFocus />,
        interview: <OralFocus />,
      }} />
      <section className={styles.reviews} aria-labelledby="answer-reviews">
        <AtlasCorners kind="plate" />
        <header>
          <h2 id="answer-reviews">復元論文・過去問レビュー</h2>
          <p>令和8年度の筆記合格時に復元した4本です。設問を分解し、自分の骨子と本番の答案を見比べてから、筆者の自己レビューを読んでみてください。</p>
        </header>
        {reviews.map(group => <div className={styles.reviewGroup} key={group.label}>
          <h3>{group.label}</h3>
          {group.articles.length ? <ul>{group.articles.map(article =>
            <li key={article.href}>
              <Link href={article.href}>{article.title}</Link>
              {article.result && <strong>{article.result}</strong>}
            </li>
          )}</ul> : <small>順次追加予定</small>}
        </div>)}
        <nav className={styles.reviewNav} aria-label="口頭試問対策">
          <a href="#interview">STEP 4　口頭試験対策へ →</a>
          <Link href="/guides/engineer/study-strategy#oral-preparation">口頭試験の4区分を確認する →</Link>
        </nav>
      </section>
      <Link href="/#exam-quest" className={styles.return}>← 資格マップへ戻る</Link>
    </main>
  </>;
}
