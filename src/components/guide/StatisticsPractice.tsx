import Link from "next/link";
import type { ReactNode } from "react";
import { RoadmapDialogue } from "@/components/roadmaps/RoadmapGuide";
import styles from "./StatisticsPractice.module.css";

const chapters = [
  { name: "データ分析の基礎", first: 1, last: 3 },
  { name: "確率と確率分布", first: 4, last: 6 },
  { name: "検定・推定・回帰分析・ベイズ", first: 7, last: 13 },
];

export default function StatisticsPractice({ title, crumbs, children }: {
  title: string;
  crumbs: [string, string][];
  children: ReactNode;
}) {
  const [heading, subtitle] = title.split("｜");
  return (
    <main id="main-content" className={styles.page}>
      <nav aria-label="パンくず" className={styles.crumbs}>
        {crumbs.map(([name, href], i) => i === crumbs.length - 1
          ? <span key={href} aria-current="page">{name}</span>
          : <Link key={href} href={href}>{name}</Link>)}
      </nav>
      <header className={styles.heading}>
        <div><span>統計検定2級</span><span>完全オリジナル13問</span><span>途中計算つき</span></div>
        <h1>{heading}<small>｜{subtitle}</small></h1>
        <p>本ページの練習問題は、統計検定（統計質保証推進協会）の過去問・CBT問題を一切使用せず、統計学の標準的な出題テーマを製造・品質・サービスの現場文脈で独自設計・検算した完全オリジナル問題です。試験制度・出題範囲の最新情報は<a href="https://www.toukei-kentei.jp/">統計検定公式サイト</a>をご確認ください。</p>
      </header>
      <RoadmapDialogue
        kyu={["「公式を丸暗記するより、『どの分布・どの検定を選ぶか』の判断軸から押さえるのがコツだキュ！", "まずは自力で解いてから途中計算を開いてみるキュ。」"]}
        ai={["「自由度の引き忘れや標準誤差の分母など、つまずきやすい箇所は『典型ミス注意』にまとめてあるピヨ。", "関連キーワードの解説ページとも行き来して定着させるピヨ。」"]}
      />
      <nav aria-label="章別目次" className={styles.contents}>
        {chapters.map(({ name, first, last }, i) => (
          <div key={name}>
            <a href={`#chapter-${i + 1}`}>第{i + 1}章：{name}</a>
            <span>
              {Array.from({ length: last - first + 1 }, (_, n) => (
                <a key={n} href={`#q${first + n}`}>Q{first + n}</a>
              ))}
            </span>
          </div>
        ))}
      </nav>
      {children}
      <nav className={styles.back} aria-label="学習に戻る">
        <Link href="/roadmaps/statistics">← 統計検定 学習ロードマップへ戻る</Link>
        <Link href="/#exam-quest">← 資格マップへ戻る</Link>
      </nav>
    </main>
  );
}
