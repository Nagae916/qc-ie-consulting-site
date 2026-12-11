import { AtlasCorners } from "@/components/site/AtlasCorners";
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Link from "next/link";
import { SiteMeta } from "@/components/site/SiteMeta";
import { RoadmapAxis } from "@/components/roadmaps/RoadmapAxis";
import { RoadmapLink, RoadmapDialogue } from "@/components/roadmaps/RoadmapGuide";
import { learningAreas } from "@/data/n-ie-lab";
import { buildRoadmapHub, type RoadmapHub } from "@/lib/roadmap-hub";
import styles from "./Roadmaps.module.css";

export const getStaticProps: GetStaticProps<RoadmapHub> = async () => ({props:buildRoadmapHub()});

function SkillTree({axes}: Pick<RoadmapHub, "axes">) {
  const goal = axes.find(axis => axis.certId === "pe-ie");
  const routes = axes.filter(axis => axis !== goal);
  return <nav className={styles.tree} id="skill-tree" aria-label="資格別の進路">
    <div className={styles.map}>
      <ul className={styles.routes}>
        {routes.map(axis => <li key={axis.certId} className={styles.branch}>
          <i className={styles.junction} aria-hidden="true" />
          <div className={styles.route}>
            <span className={styles.caption}>{axis.axis.replace(/軸$/, "ルート")}</span>
            <div className={styles.routeMain}>
              <a className={styles.node} href={"#"+axis.certId}><span aria-hidden="true">▶</span> {axis.shortTitle}</a>
              <span className={styles.levels}>{axis.levels.map(s => s.level).join(" → ")}</span>
            </div>
            <RoadmapLink href={axis.detailHref} />
            {axis.certId === "toukei-2" && <a className={styles.ds} href="#ds-preview">DS検定（準備中）</a>}
          </div>
        </li>)}
      </ul>
      {goal && <div className={styles.goal}>
        <AtlasCorners kind="plate" />
        <svg className={styles.arrowhead} aria-hidden="true" viewBox="0 0 20 16"><path d="M1 1 18 8 1 15l5-7z" fill="#d6b457" stroke="#806432"/><path d="m6 8 10 0" stroke="#806432"/></svg>
        <span className={styles.goalBadge}>GOAL</span>
        <a className={styles.node} href={"#"+goal.certId}><span aria-hidden="true">▶</span> {goal.title}</a>
        <span className={styles.levels}>{goal.levels.map(s => s.level).join(" → ")}</span>
        <RoadmapLink href={goal.detailHref} />
      </div>}
    </div>
  </nav>;
}

export default function Roadmaps({axes,dsGuide}: InferGetStaticPropsType<typeof getStaticProps>) {
  return <>
    <SiteMeta title="資格ロードマップ" path="/roadmaps" description="品質管理・生産・統計・経営工学の4軸から、資格の段階に合わせて重要用語と学習ステップをたどります。" />
    <main id="main-content" className={styles.page}>
      <nav aria-label="パンくず" className={styles.crumb}><Link href="/">トップ</Link> / 資格ロードマップ</nav>
      <h1>資格ロードマップ</h1>
      <RoadmapDialogue />
      <SkillTree axes={axes} />
      <div className={styles.chapters}>
        {axes.map(axis=><RoadmapAxis key={axis.certId} axis={axis}><RoadmapLink href={axis.detailHref} /></RoadmapAxis>)}
        <section className={styles.preview} aria-labelledby="ds-preview">
          <small>準備中 ／ Coming Soon</small>
          <h2 id="ds-preview">DS検定（データサイエンティスト検定）</h2>
          <p>別資格の参考ガイド：<Link href={dsGuide.href}>{dsGuide.label}</Link></p>
        </section>
      </div>
      <section id="tes" className={styles.practice} aria-labelledby="practice-guides">
        <h2 id="practice-guides">実践演習・試験対策ガイド一覧</h2>
        <ul>{learningAreas.filter(area => area.href !== "/roadmaps#tes").map(area=><li key={area.href}><Link href={area.href}>{area.title}</Link></li>)}
          <li><Link href="/guides/engineer/practice">技術士の実践演習</Link></li>
          <li><Link href="/guides/engineer/learning-map">ものづくり全体の学習マップ</Link></li>
        </ul>
      </section>
      <Link className={styles.back} href="/themes">4テーマを見る</Link>
    </main>
  </>;
}
