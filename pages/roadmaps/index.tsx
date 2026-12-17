import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Link from "next/link";
import { SiteMeta } from "@/components/site/SiteMeta";
import { RoadmapAxis } from "@/components/roadmaps/RoadmapAxis";
import { RoadmapLink, RoadmapDialogue } from "@/components/roadmaps/RoadmapGuide";
import { buildRoadmapHub, type RoadmapHub } from "@/lib/roadmap-hub";
import styles from "./Roadmaps.module.css";

export const getStaticProps: GetStaticProps<RoadmapHub> = async () => ({props:buildRoadmapHub()});

function SkillTree({axes}: Pick<RoadmapHub, "axes">) {
  const general = axes.find(axis => axis.certId === "pe-ie");
  const specialties = axes.filter(axis => axis !== general);
  return <nav className={styles.tree} id="skill-tree" aria-label="資格別の進路">
    {general && <div className={styles.general}>
      <span className={styles.caption}>経営工学全体を俯瞰する総合資格</span>
      <a className={styles.node} href={"#" + general.certId}>{general.title}</a>
      <span className={styles.levels}>{general.levels.map(s => s.level).join(" → ")}</span>
      <RoadmapLink href={general.detailHref} />
    </div>}
    <ul className={styles.routes} aria-label="専門を深める4資格">
      {specialties.map(axis => <li key={axis.certId} className={styles.route}>
        <span className={styles.caption}>{axis.axis.replace(/軸$/, "ルート")}</span>
        <a className={styles.node} href={"#" + axis.certId}>{axis.shortTitle}</a>
        <span className={styles.levels}>{axis.levels.map(s => s.level).join(" → ")}</span>
        <RoadmapLink href={axis.detailHref} />
      </li>)}
      <li className={styles.route} id="ds-preview">
        <span className={styles.caption}>データ活用ルート</span>
        <strong className={styles.node}>DS検定<small>（データサイエンティスト）</small></strong>
        <span className={styles.pending}>準備中</span>
      </li>
    </ul>
  </nav>;
}

// Keep the shared exam data in catalog order; only the map and its chapters use this order.
const displayOrder = ["pe-ie", "qc-kentei", "biz-career-production", "toukei-2"];

export default function Roadmaps({axes: catalog}: InferGetStaticPropsType<typeof getStaticProps>) {
  const axes = [...catalog]
    .sort((a, b) => displayOrder.indexOf(a.certId) - displayOrder.indexOf(b.certId))
    .map((axis, i) => ({...axis, number: i + 1, axis: axis.certId === "pe-ie" ? "総合資格" : axis.axis}));
  return <>
    <SiteMeta title="資格ロードマップ" path="/roadmaps" description="経営工学全体を俯瞰する技術士と、専門を深めるQC検定・生産管理・統計検定・DS検定を比較。公開中の4資格は、試験ごとに重要用語と学習ステップをたどれます。" />
    <main id="main-content" className={styles.page}>
      <nav aria-label="パンくず" className={styles.crumb}><Link href="/">トップ</Link> / 資格ロードマップ</nav>
      <h1>資格ロードマップ</h1>
      <div className={styles.lead}>
        <p>経営工学に関わる主要資格のつながりと、合格までの道筋をまとめた案内図です。</p>
        <p>資格を「ゴール」ではなく現場と理論をつなぐ羅針盤として、実務で説明できる力へ変えていくために活用してください。</p>
      </div>
      <RoadmapDialogue />
      <SkillTree axes={axes} />
      <div className={styles.chapters}>
        {axes.map(axis=><RoadmapAxis key={axis.certId} axis={axis}><RoadmapLink href={axis.detailHref} /></RoadmapAxis>)}
      </div>
      <a className={styles.back} href="#skill-tree">資格別の進路へ戻る</a>
    </main>
  </>;
}
