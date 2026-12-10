import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Link from "next/link";
import { SiteMeta } from "@/components/site/SiteMeta";
import { RoadmapAxis } from "@/components/roadmaps/RoadmapAxis";
import { learningAreas } from "@/data/n-ie-lab";
import { buildRoadmapHub, type RoadmapHub } from "@/lib/roadmap-hub";
import styles from "./Roadmaps.module.css";

export const getStaticProps: GetStaticProps<RoadmapHub> = async () => ({props:buildRoadmapHub()});

function SkillTree({axes}: Pick<RoadmapHub, "axes">) {
  const goal = axes.find(axis => axis.certId === "pe-ie");
  const routes = axes.filter(axis => axis !== goal);
  return <nav className={styles.tree} aria-labelledby="skill-tree">
    <h2 id="skill-tree">資格スキルツリー</h2>
    <div className={styles.map}>
      <ul className={styles.routes}>
        {routes.map(axis => <li key={axis.certId} className={styles.branch}>
          <div className={styles.route}>
            <span className={styles.caption}>{axis.axis.replace(/軸$/, "ルート")}</span>
            <div className={styles.routeMain}>
              <a className={styles.node} href={"#"+axis.certId}><span aria-hidden="true">▶</span> {axis.shortTitle}</a>
              <span className={styles.levels}>{axis.levels.map(s => s.level).join(" → ")}</span>
            </div>
            {axis.certId === "toukei-2" && <a className={styles.ds} href="#ds-preview">DS検定（準備中）</a>}
          </div>
        </li>)}
      </ul>
      {goal && <div className={styles.goal}>
        <span className={styles.goalBadge}>GOAL</span>
        <a className={styles.node} href={"#"+goal.certId}><span aria-hidden="true">▶</span> {goal.title}</a>
        <span className={styles.levels}>{goal.levels.map(s => s.level).join(" → ")}</span>
      </div>}
    </div>
    <p className={styles.guide}>実務に近い基礎（3級）から始め、専門を深めて技術士（経営工学）へつなぐ全体マップです。各資格名から詳細へ移動できます。</p>
  </nav>;
}

export default function Roadmaps({axes,dsGuide}: InferGetStaticPropsType<typeof getStaticProps>) {
  return <>
    <SiteMeta title="資格ロードマップ" path="/roadmaps" description="品質管理・生産・統計・経営工学の4軸から、資格の段階に合わせて重要用語と学習の道のりをたどります。" />
    <main id="main-content" className={styles.page}>
      <nav aria-label="パンくず" className={styles.crumb}><Link href="/">トップ</Link> / 資格ロードマップ</nav>
      <h1>資格ロードマップ</h1>
      <SkillTree axes={axes} />
      <div className={styles.chapters}>
        {axes.map(axis=><RoadmapAxis key={axis.certId} axis={axis} />)}
        <section className={styles.preview} aria-labelledby="ds-preview">
          <small>準備中 ／ Coming Soon</small>
          <h2 id="ds-preview">DS検定（データサイエンティスト検定）</h2>
          <p>別資格の参考ガイド：<Link href={dsGuide.href}>{dsGuide.label}</Link></p>
        </section>
      </div>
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
