import Link from "next/link";

import { PortfolioHeader } from "@/components/site/Portfolio";
import s from "@/components/site/Portfolio.module.css";
import { SiteMeta } from "@/components/site/SiteMeta";

const serviceAreas = [
  {
    title: "品質規格・管理方法の整理",
    description: "要求事項、重要特性、リスク、測定方法、判定条件を整理し、規格書や管理表の骨格へ落とします。",
    outputs: ["品質特性一覧", "規格設定根拠", "初期流動管理表", "判定フロー"],
  },
  {
    title: "試験・評価設計",
    description: "試験目的、試料、条件、比較対象、判定基準を整理し、結果を意思決定へ使える形にします。",
    outputs: ["試験要求事項", "サンプリング計画", "結果レビュー様式", "評価基準"],
  },
  {
    title: "業務・改善プロセスの構造化",
    description: "属人的な判断や一時対策を、標準、役割、KPI、レビュー手順を持つ仕組みへ整理します。",
    outputs: ["業務フロー", "役割分担表", "KPI設計", "チェックリスト"],
  },
  {
    title: "研修・図解・ツール化",
    description: "複雑な品質・生産・統計の考え方を、研修資料、図解、演習、簡易ツールへ変換します。",
    outputs: ["研修構成", "関係図", "演習問題", "計算・判断ツール"],
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      <SiteMeta
        title="相談できる内容"
        description="品質規格、評価設計、改善プロセス、研修・図解・ツール化について、当ラボが支援できる領域を紹介します。"
        path="/services"
      />
      <main id="main-content" className={s.page}>
        <PortfolioHeader label="Services" title="相談できる内容" />
        <p className={s.intro}>
          答えだけを提示するのではなく、課題、制約、判断基準を整理し、現場で使える成果物へ変換する支援を想定しています。
        </p>
        <section>
          <h2>対応領域と成果物</h2>
          <p>依頼内容と保有情報を確認し、実施可能な範囲を個別に判断します。</p>
          {serviceAreas.map((area, index) => (
            <article key={area.title} className={s.service}>
              <div>
                <h3><span className={s.number}>{String(index + 1).padStart(2, "0")}</span>{area.title}</h3>
                <p>{area.description}</p>
              </div>
              <div>
                <h4>成果物の例</h4>
                <ul>{area.outputs.map(output => <li key={output}>{output}</li>)}</ul>
              </div>
            </article>
          ))}
        </section>
        <nav aria-label="ご相談の前に" className={s.actions}>
          <Link href="/about#principles">ラボの制作方針を見る</Link>
          <Link className={s.button} href="/contact">問い合わせ方法を見る</Link>
        </nav>
      </main>
    </>
  );
}
