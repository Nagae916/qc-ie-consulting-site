import { RoadmapSteps } from "@/components/roadmaps/RoadmapSteps";
import { WrittenFocus, OralFocus } from "@/components/guide/PeExamFocus";
import { AtlasCorners } from "@/components/site/AtlasCorners";
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Link from "next/link";
import { RoadmapIntro } from "@/components/roadmaps/RoadmapGuide";
import { SiteMeta } from "@/components/site/SiteMeta";
import { NOTE_PROFILE_URL } from "@/data/social";
import { buildPeRoadmap } from "@/lib/roadmap-hub";
import { buildPeAnswerReviews } from "@/lib/pe-answer-reviews";
import hub from "./Roadmaps.module.css";
import styles from "./PeRoadmap.module.css";

export const getStaticProps: GetStaticProps<{steps:ReturnType<typeof buildPeRoadmap>; reviews:ReturnType<typeof buildPeAnswerReviews>}> = async () => ({
  props:{steps:buildPeRoadmap(), reviews:buildPeAnswerReviews()}
});

const title = "技術士（経営工学部門）の学習ロードマップ";
const shortcuts = [
  { href: "/guides/engineer/basic-practice", title: "一次・独自基礎演習", action: "計算の手順を確かめる" },
  { href: "/guides/engineer/past-exam-trend-map", title: "出題傾向・設問パターン整理", action: "設問で求められることを読み解く" },
  { href: "/guides/engineer/frequent-keywords-map", title: "頻出キーワードマップ", action: "論点に合う専門用語を探す" },
  { href: "/guides/engineer/practice", title: "二次・独自答案演習", action: "骨子を作り、答案にまとめる" },
];

export default function PeRoadmap({steps,reviews}:InferGetStaticPropsType<typeof getStaticProps>) {
  return <>
    <SiteMeta
      title={title + "｜勉強法・独自演習・復元論文"}
      path="/roadmaps/pe-ie"
      description="技術士（経営工学部門）の一次・二次・口頭試験対策を体系化した学習ロードマップ。出題傾向と設問パターンの整理、頻出キーワード、独自演習問題、復元論文レビューまでを一気通貫で学べます。"
    />
    <main id="main-content" className={`${hub.page} ${styles.pePage}`}>
      <RoadmapIntro title={title}
        kyu={["「技術士（経営工学部門）って、すごく難しそうな上位資格だキュ……」","一次試験に二次筆記、口頭試問まであって、全体像がつかめないキュ！"]}
        ai={["「設計・生産・物流・品質・経営を丸ごと俯瞰して課題を解く、総合職の資格ピヨ！」","いきなり全部を完璧にする必要はないピヨ。まずは一次試験の基礎から二次・口頭試問までの流れを押さえて、今ある現場経験を一つずつ整理していくピヨ！"]}
      />
      <p className={styles.overview}>
        一次試験の基礎固めから業務の棚卸し、<wbr />論述対策、口頭試験まで。
        <br />出題傾向の整理、頻出キーワード、<wbr />独自演習問題、復元論文レビューを<wbr />一つにまとめました。
      </p>
      <nav className={styles.shortcuts} aria-label="目的別に学ぶ">
        {shortcuts.map(item => (
          <Link key={item.href} href={item.href}>
            <strong>{item.title}</strong>
            <span>{item.action}</span>
          </Link>
        ))}
      </nav>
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
      <RoadmapSteps steps={steps} supplements={{
        essay: <>
          <h3>設問を読み、骨子から答案へ</h3>
          <ul className={styles.links}>
            {shortcuts.slice(1).map(item => (
              <li key={item.href}><Link href={item.href}>{item.title}で{item.action}</Link></li>
            ))}
            <li><a href="#answer-reviews">復元論文レビューで自分の答案と見比べる</a></li>
          </ul>
          <WrittenFocus />
        </>,
        interview: <OralFocus />,
      }} />
      <section className={styles.reviews} aria-labelledby="answer-reviews">
        <AtlasCorners kind="plate" />
        <header>
          <h2 id="answer-reviews">復元論文レビュー</h2>
          <p>令和8年度の筆記合格時に復元した答案です。設問を分解し、自分の骨子と本番の答案を見比べてから、筆者の自己レビューを読んでみてください。</p>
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
        <nav className={styles.reviewNav} aria-label="復元論文の次に学ぶ">
          <a href="#interview">STEP 4　口頭試験対策へ →</a>
          <Link href="/guides/engineer/study-strategy#oral-preparation">口頭試験の4区分を確認する →</Link>
          <Link href="/guides/engineer/past-exam-trend-map">出題傾向・設問パターン整理で関連テーマを確認する →</Link>
        </nav>
      </section>
      <nav className={styles.more} aria-label="さらに学ぶ">
        <Link href="/guides/engineer">技術士のキーワード・ガイド索引へ →</Link>
        <a href={NOTE_PROFILE_URL} target="_blank" rel="noopener noreferrer">受験体験を公式noteで読む ↗</a>
      </nav>
      <Link href="/#exam-quest" className={styles.return}>← 資格マップへ戻る</Link>
    </main>
  </>;
}
