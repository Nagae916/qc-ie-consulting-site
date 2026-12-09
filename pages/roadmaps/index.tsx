import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SiteMeta } from "@/components/site/SiteMeta";
import { RoadmapAxis } from "@/components/roadmaps/RoadmapAxis";
import { DialogueTurn } from "@/components/site/DialogueTurn";
import { learningAreas } from "@/data/n-ie-lab";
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
      <nav aria-label="パンくず" className={styles.crumb}><Link href="/">トップ</Link> / 資格ロードマップ</nav>
      <h1>資格ロードマップ</h1>
      <div className={'torinome-frame '+styles.window}>
        <DialogueTurn speaker="kyu" expression="worry">資格の勉強を始めたいんだけど、いきなり2級や1級から受けてもいいのかな？どの資格から手をつければいいか迷っちゃうキュ…</DialogueTurn>
        <DialogueTurn speaker="ai" expression="idea"><strong>まずは自分の実務に近い軸を選んで、基礎（3級レベル）から土台を固めるのが近道だよ。</strong> 受験する級が2級からでも、基本用語やデータの見方を飛ばすと応用でつまずきやすいんだ。各ステップの重要用語から現場の「道のり」へつなげて学んでいこう。</DialogueTurn>
        <DialogueTurn speaker="kyu" expression="happy">なるほど！今の仕事に近い軸から始めて、基礎→応用へと一歩ずつ地図を広げていけばいいんだね！</DialogueTurn>
      </div>
      <nav className={styles.axes} aria-label="学習軸">
        {axes.map(a=><a key={a.certId} className={current===a.certId?"torinome-frame":undefined} href={"#"+a.certId} aria-current={current===a.certId?"location":undefined}>
          <span>0{a.number}</span>{a.shortTitle}</a>)}
      </nav>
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
