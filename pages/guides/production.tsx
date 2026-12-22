import hub from "@/components/guide/GuideDirectory.module.css";
import Link from "next/link";
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import { buildExamRoadmap, type RoadmapAxisData } from "@/lib/roadmap-hub";
import { RoadmapAxis } from "@/components/roadmaps/RoadmapAxis";
import { SiteMeta } from "@/components/site/SiteMeta";

const learningAreas = [
  {
    title: "生産計画",
    description: "需要と供給能力を整合させる",
    keywords: [
      { label: "S&OP", href: "/guides/engineer/s-and-op" },
      { label: "需給調整", href: "/guides/engineer/demand-supply-adjustment" },
      { label: "MRP", href: "/guides/engineer/mrp" },
    ],
  },
  {
    title: "工程管理",
    description: "工程の進捗・負荷・納期を管理する",
    keywords: [
      { label: "リードタイム短縮", href: "/guides/engineer/lead-time-reduction" },
      { label: "TOC理論", href: "/guides/engineer/toc" },
      { label: "変更点管理と交絡回避", href: "/guides/engineer/change-point-and-confounding-control" },
      { label: "平準化", href: "/guides/engineer/heijunka" },
    ],
  },
  {
    title: "在庫管理",
    description: "欠品と過剰在庫のバランスを取る",
    keywords: [
      { label: "在庫最適化", href: "/guides/engineer/inventory-optimization" },
      { label: "安全在庫", href: "/guides/engineer/safety-stock" },
      { label: "ABC分析", href: "/guides/engineer/abc-analysis" },
    ],
  },
  {
    title: "IE・作業改善",
    description: "作業・工程・レイアウトを改善する",
    keywords: [
      { label: "作業研究", href: "/guides/engineer/practice-productivity-improvement#使うキーワードを選ぶ" },
      { label: "標準時間", href: "/guides/engineer/standard-time" },
      { label: "ラインバランシング", href: "/guides/engineer/line-balancing" },
    ],
  },
  {
    title: "設備管理",
    description: "設備ロスを可視化し生産性を高める",
    keywords: [
      { label: "OEE", href: "/guides/engineer/oee" },
      { label: "段取短縮", href: "/guides/engineer/setup-time-reduction" },
      { label: "SMED", href: "/guides/engineer/smed" },
    ],
  },
  {
    title: "SCM",
    description: "調達・生産・物流を全体最適化する",
    keywords: [
      { label: "SCM", href: "/guides/engineer/scm" },
      { label: "デカップリングポイント", href: "/guides/engineer/decoupling-point" },
      { label: "ブルウィップ効果", href: "/guides/engineer/bullwhip-effect" },
    ],
  },
  {
    title: "物流管理",
    description: "保管・荷役・輸配送を最適化する",
    keywords: [
      { label: "WMS", href: "/guides/engineer/wms" },
      { label: "TMS", href: "/guides/engineer/tms" },
      { label: "モーダルシフト", href: "/guides/engineer/modal-shift" },
    ],
  },
];

const learningSteps = [
  "生産管理の全体像をつかむ",
  "生産計画・需給調整を理解する",
  "工程管理・リードタイム短縮を学ぶ",
  "在庫管理・SCMを学ぶ",
  "IE・設備効率・作業改善を学ぶ",
  "物流管理・サプライチェーン全体最適へ広げる",
];

const linkGroups = [
  {
    title: "生産計画・需給調整",
    links: [
      { label: "S&OP", href: "/guides/engineer/s-and-op" },
      { label: "需給調整", href: "/guides/engineer/demand-supply-adjustment" },
      { label: "MRP", href: "/guides/engineer/mrp" },
      { label: "平準化", href: "/guides/engineer/heijunka" },
    ],
  },
  {
    title: "工程管理・改善",
    links: [
      { label: "リードタイム短縮", href: "/guides/engineer/lead-time-reduction" },
      { label: "TOC理論", href: "/guides/engineer/toc" },
      { label: "OEE", href: "/guides/engineer/oee" },
      { label: "段取短縮", href: "/guides/engineer/setup-time-reduction" },
      { label: "SMED", href: "/guides/engineer/smed" },
      { label: "多品種混流生産", href: "/guides/engineer/mixed-model-production" },
    ],
  },
  {
    title: "SCM・在庫管理",
    links: [
      { label: "SCM", href: "/guides/engineer/scm" },
      { label: "デカップリングポイント", href: "/guides/engineer/decoupling-point" },
      { label: "ブルウィップ効果", href: "/guides/engineer/bullwhip-effect" },
      { label: "デマンドドリブン", href: "/guides/engineer/demand-driven" },
      { label: "JIT", href: "/guides/engineer/jit" },
    ],
  },
  {
    title: "物流管理",
    links: [
      { label: "WMS", href: "/guides/engineer/wms" },
      { label: "TMS", href: "/guides/engineer/tms" },
      { label: "モーダルシフト", href: "/guides/engineer/modal-shift" },
      { label: "フィジカルインターネット", href: "/guides/engineer/physical-internet" },
      { label: "物流2024年問題", href: "/guides/engineer/logistics-2024" },
    ],
  },
  {
    title: "DX・データ活用",
    links: [
      { label: "DX", href: "/guides/engineer/dx" },
      { label: "データドリブン", href: "/guides/engineer/data-driven" },
      { label: "ERP", href: "/guides/engineer/erp" },
      { label: "MES", href: "/guides/engineer/mes" },
    ],
  },
];

const futureTopics = [
  "生産計画の基本",
  "工程管理の基本",
  "在庫管理の基本",
  "IE・作業研究",
  "ラインバランシング",
  "標準時間",
  "設備効率とOEE",
  "生産リードタイム短縮",
  "多品種少量生産",
  "SCMと生産管理",
  "物流管理との接続",
];

const nextLinks = [
  { label: "技術士 経営工学部門の使い方ガイド", href: "/guides/engineer/how-to-study" },
  { label: "技術士 経営工学 最重要キーワード100", href: "/guides/engineer/keyword-priority-100" },
  { label: "SCM", href: "/guides/engineer/scm" },
  { label: "S&OP", href: "/guides/engineer/s-and-op" },
  { label: "OEE", href: "/guides/engineer/oee" },
  { label: "リードタイム短縮", href: "/guides/engineer/lead-time-reduction" },
  { label: "MRP", href: "/guides/engineer/mrp" },
];

export const getStaticProps: GetStaticProps<{roadmap:RoadmapAxisData}> = async () => ({props:{roadmap:buildExamRoadmap("production")}});

export default function ProductionGuidePage({roadmap}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <SiteMeta
        title="生産管理を学ぶ｜経営工学の中核領域"
        description="生産管理を、経営工学における中核領域として、生産計画・工程管理・在庫管理・IE・設備効率・SCM・物流管理の観点から整理します。"
        path="/guides/production"
      />

      <main className={hub.paper}>
        <section className={hub.lead}>
          <div>
            <div className={hub.meta}>
              <Link href="/" className="underline">トップ</Link> / <Link href="/guides" className="underline">ガイド</Link> / 生産管理
            </div>
            <p className="mt-6 text-sm font-semibold text-[#6c5640]">PRODUCTION MANAGEMENT</p>
            <h1 className="mt-3 font-bold">生産管理を学ぶ</h1>
            <p className="mt-4 max-w-3xl leading-8 text-[#4a6252]">
              生産管理は、需要・生産能力・在庫・工程・人員・設備・物流をつなぎ、QCDを実現する経営工学の中核領域です。
              このページでは、工程を管理する技術だけでなく、経営資源を使って価値を安定的に生み出す仕組みとして整理します。
            </p>
          </div>
        </section>

        <div>
          <section className={hub.section}>
            <h2 className={hub.title}>このページの役割</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#4a6252]">
              このページは、生産管理の学習入口です。今後、生産計画、工程管理、在庫管理、IE、設備効率、SCM、物流管理などのコンテンツを追加していきます。
              現時点では、既存の経営工学・技術士キーワードページも活用しながら、学習領域の全体像を示します。
            </p>
          </section>

          <section className={hub.section}>
            <h2 className={hub.title}>生産管理の対話教材</h2>
            <div className="grid gap-x-8 md:grid-cols-2">
              <Link className={hub.item} href="/guides/engineer/equipment-downtime-five-machines">
                <span className={hub.meta}>PM01 ／ 全4問</span>
                <h3 className="font-bold">5設備の停止時間分析｜稼働時間・故障件数・復旧時間の切り分けと集中度評価</h3>
              </Link>
              <Link className={hub.item} href="/guides/engineer/twist-count-single-yarn-strength">
                <span className={hub.meta}>PM02 ／ 全4問</span>
                <h3 className="font-bold">撚数×単糸強力｜紡績条件の最適化と飽和・低下カーブの読み方</h3>
              </Link>
            </div>
          </section>

          <section className={hub.section}>
            <SectionHeader title="生産管理で学ぶ主な領域" description="生産管理を、計画・工程・在庫・作業・設備・SCM・物流の切り口で整理します。" />
            <div className="mt-5 grid gap-x-8 md:grid-cols-2 xl:grid-cols-3">
              {learningAreas.map((area) => (
                <section key={area.title} className={hub.item}>
                  <h3 className="text-lg font-bold text-[#1c3b2b]">{area.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#4a6252]">{area.description}</p>
                  <div className={hub.links}>
                    {area.keywords.map((keyword) => (
                      <Link key={keyword.href} href={keyword.href}>
                        {keyword.label}
                      </Link>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </section>

          <section className={hub.section}>
            <SectionHeader title="生産管理の学習フロー" description="最初は全体像をつかみ、計画・工程・在庫・改善・物流へ順に広げます。" />
            <div className="mt-5 grid gap-x-8 md:grid-cols-2 lg:grid-cols-3">
              {learningSteps.map((step, index) => (
                <div key={step} className={hub.item}>
                  <span className="text-xs font-bold text-[#6c5640]">STEP {index + 1}</span>
                  <p className="mt-2 font-bold text-[#1c3b2b]">{step}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={hub.section}>
            <SectionHeader title="既存ページから学び始める" description="生産管理の個別ページは今後拡充します。まずは関連する経営工学キーワードから学習できます。" />
            <div className="mt-5 grid gap-x-8 lg:grid-cols-2">
              {linkGroups.map((group) => (
                <section key={group.title} className={hub.item}>
                  <h3 className="font-bold text-[#1c3b2b]">{group.title}</h3>
                  <div className={hub.links}>
                    {group.links.map((link) => (
                      <Link key={link.href} href={link.href}>
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </section>

          <section className={hub.section}>
            <h2 className={hub.title}>技術士・QC・統計との関係</h2>
            <div className="mt-4 grid gap-x-8 md:grid-cols-2">
              <RelationCard title="QC・品質管理" description="生産管理の中で品質を安定させるために使います。QMS、管理図、工程能力、実験計画法は工程改善と品質保証に接続します。" />
              <RelationCard title="統計・データ分析" description="需要予測、工程能力、品質管理、改善効果検証に使います。データで現状を読み、施策の効果を確認する土台です。" />
              <RelationCard title="技術士 経営工学部門" description="生産管理の知識を、課題抽出・解決策・リスク・倫理・社会の持続可能性へ展開します。" />
              <RelationCard title="生産管理" description="需要、工程、在庫、設備、物流をつなぎ、QCDを安定的に実現する実務中核領域です。" />
            </div>
          </section>

          <section className={hub.section}>
            <SectionHeader title="今後拡充予定" description="生産管理の学習領域として、今後も専用コンテンツを増やしていきます。" />
            <div className={hub.links}>
              {futureTopics.map((topic) => (
                <span key={topic}>
                  {topic}
                </span>
              ))}
            </div>
          </section>

          <section className={hub.section}>
            <h2 className={hub.title}>次に読むページ</h2>
            <div className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {nextLinks.map((link) => (
                <Link key={link.href} href={link.href} className={hub.item}>
                  {link.label}
                </Link>
              ))}
            </div>
          </section>
        </div>
        <div className={hub.section}><RoadmapAxis axis={roadmap} /></div>
      </main>
    </>
  );
}

function SectionHeader({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <h2 className={hub.title}>{title}</h2>
      <p className="mt-2 text-sm leading-7 text-[#4a6252]">{description}</p>
    </div>
  );
}

function RelationCard({ title, description }: { title: string; description: string }) {
  return (
    <div className={hub.item}>
      <h3 className="font-bold text-[#1c3b2b]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#4a6252]">{description}</p>
    </div>
  );
}
