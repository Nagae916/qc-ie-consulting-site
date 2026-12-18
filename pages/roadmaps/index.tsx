import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Link from "next/link";
import { useEffect } from "react";
import { JobMap, jobOrder } from "@/components/roadmaps/JobMap";
import { SiteMeta } from "@/components/site/SiteMeta";
import { RoadmapAxis } from "@/components/roadmaps/RoadmapAxis";
import { RoadmapLink, RoadmapDialogue } from "@/components/roadmaps/RoadmapGuide";
import { buildRoadmapHub, type RoadmapHub } from "@/lib/roadmap-hub";
import styles from "./Roadmaps.module.css";

export const getStaticProps: GetStaticProps<RoadmapHub> = async () => ({props:buildRoadmapHub()});

function openChapter(id: string) {
  const chapter = document.getElementById(id);
  if (!(chapter instanceof HTMLDetailsElement)) return;
  chapter.open = true;
  chapter.querySelector("summary")?.focus({ preventScroll: true });
  chapter.scrollIntoView({ block: "start" });
}

export default function Roadmaps({axes: catalog}: InferGetStaticPropsType<typeof getStaticProps>) {
  const axes = [...catalog]
    .sort((a, b) => jobOrder.indexOf(a.certId) - jobOrder.indexOf(b.certId))
    .map((axis, i) => ({...axis, number: i + 1, axis: axis.certId === "pe-ie" ? "総合資格" : axis.axis}));
  useEffect(() => {
    const followHash = () => openChapter(window.location.hash.slice(1));
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, []);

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
      <JobMap onSelect={openChapter} />
      <div className={styles.chapters}>
        {axes.map(axis=><RoadmapAxis key={axis.certId} axis={axis}><RoadmapLink href={axis.detailHref} /></RoadmapAxis>)}
        <details className={styles.pending}>
          <summary>DS検定（データサイエンティスト）<span>準備中</span></summary>
          <p>データ活用ルートの合格ロードマップ本編は準備中です。</p>
        </details>
      </div>
      <a className={styles.back} href="#skill-tree">資格マップへ戻る</a>
    </main>
  </>;
}
