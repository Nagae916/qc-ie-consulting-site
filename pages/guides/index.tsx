import hub from "@/components/guide/GuideDirectory.module.css";
import { DomainIcon } from "@/components/site/DomainIcon";
import type { DomainId } from "@/data/keywords-summary";
import Link from "next/link";
import type { GetStaticProps, InferGetStaticPropsType } from "next";

import * as CL from "contentlayer/generated";
import { SiteMeta } from "@/components/site/SiteMeta";
import { isGuideContent } from "@/lib/content-classification";
import { isPublishedGuideStatus } from "@/lib/frontmatter-normalization";

type Pillar = {
  domain: DomainId;
  title: string;
  description: string;
  href: string;
};

type RecentGuide = {
  title: string;
  description: string;
  href: string;
  category: string;
};

type GuideLike = {
  title?: unknown;
  description?: unknown;
  exam?: unknown;
  slug?: unknown;
  status?: unknown;
  updatedAt?: unknown;
  date?: unknown;
  publishedAt?: unknown;
  _raw?: { flattenedPath?: string };
};

const pillars: Pillar[] = [
  {
    title: "QC・品質管理",
    description: "品質保証、品質改善、QMS、QC検定、管理図、工程能力、実験計画法などを学びます。",
    domain: "design-qa",
    href: "/guides/qc",
  },
  {
    title: "統計・データ分析",
    description: "記述統計、確率分布、推定、検定、回帰分析、分散分析などを、品質管理や生産管理を支える数理基盤として学びます。",
    domain: "data",
    href: "/guides/stat",
  },
  {
    title: "技術士 経営工学部門",
    description: "過去問傾向、設問形式、答案骨子、白書・キーワード、模範答案例、答案型別練習をつなげて、技術士第二次試験に向けた答案力を高めます。",
    domain: "management",
    href: "/guides/engineer",
  },
  {
    title: "生産管理",
    description: "生産計画、工程管理、在庫管理、IE、設備効率、SCM、物流管理を、経営工学の中核領域として学びます。",
    domain: "production",
    href: "/guides/production",
  },
];

const purposeLinks = [
  {
    title: "QC検定・品質管理を学びたい",
    description: "品質改善やQMS、QC検定に必要な基礎から確認します。",
    href: "/guides/qc",
  },
  {
    title: "統計を基礎から学びたい",
    description: "記述統計、検定、回帰分析などを段階的に学びます。",
    href: "/guides/stat",
  },
  {
    title: "技術士二次試験の答案力を上げたい",
    description: "過去問傾向から答案骨子、白書・キーワード、模範答案例、練習へ進みます。",
    href: "/guides/engineer",
  },
  {
    title: "生産管理を体系的に学びたい",
    description: "生産計画、工程管理、在庫管理、SCM、物流管理の入口です。",
    href: "/guides/production",
  },
  {
    title: "実務改善に使える知識を整理したい",
    description: "品質、統計、技術士、生産管理から近い学習領域を選び、必要な知識へ進みます。",
    href: "/guides",
  },
];

const categoryLabels: Record<string, string> = {
  qc: "QC・品質管理",
  stat: "統計・データ分析",
  engineer: "技術士 経営工学部門",
};

const collectDocs = (): GuideLike[] => {
  const arrays = Object.values(CL).filter((value: unknown) => {
    if (!Array.isArray(value) || value.length === 0) return false;
    const first = value[0] as { _raw?: unknown } | undefined;
    return typeof first === "object" && !!first?._raw;
  }) as GuideLike[][];
  return arrays.flat();
};

const getGuideTime = (guide: GuideLike) => {
  const rawDate = guide.updatedAt ?? guide.date ?? guide.publishedAt;
  if (typeof rawDate !== "string") return 0;
  const time = new Date(rawDate).getTime();
  return Number.isFinite(time) ? time : 0;
};

const toRecentGuide = (guide: GuideLike): RecentGuide | null => {
  const title = typeof guide.title === "string" ? guide.title : "";
  const description = typeof guide.description === "string" ? guide.description : "";
  const exam = typeof guide.exam === "string" ? guide.exam : "";
  const slug = typeof guide.slug === "string" ? guide.slug : "";
  if (!title || !slug || !["qc", "stat", "engineer"].includes(exam)) return null;
  if (!isGuideContent({ slug })) return null;
  return {
    title,
    description,
    href: `/guides/${exam}/${slug}`,
    category: categoryLabels[exam] ?? "ガイド",
  };
};

export const getStaticProps: GetStaticProps<{ recentGuides: RecentGuide[] }> = async () => {
  const recentGuides = collectDocs()
    .filter((guide) => isPublishedGuideStatus(guide.status))
    .sort((a, b) => getGuideTime(b) - getGuideTime(a))
    .map(toRecentGuide)
    .filter((guide): guide is RecentGuide => guide !== null)
    .slice(0, 6);

  return { props: { recentGuides }, revalidate: 1800 };
};

export default function GuidesIndexPage({ recentGuides }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <SiteMeta
        title="ガイド"
        description="当ラボの体系学習ガイドです。QC・品質管理、統計・データ分析、技術士 経営工学部門、生産管理から学習を始められます。"
        path="/guides"
      />

      <main className={`${hub.paper} ${hub.directory}`}>
        <section className={hub.lead}>
          <div>
            <p className="text-sm font-semibold text-[#6c5640]">GUIDES</p>
            <h1 className="mt-3 font-bold">学びたい領域から選ぶ</h1>
            <p className="mt-4 max-w-3xl leading-8 text-[#4a6252]">
              当ラボでは、経営工学を中心に、QC・品質管理、統計・データ分析、技術士 経営工学部門、生産管理を体系的に学べます。
              まずは目的に合う領域を選び、各ガイドで全体像から深掘りしていきます。
            </p>
          </div>
        </section>

        <section className={hub.section}>
          <SectionTitle title="目的に合う学習領域を選ぶ" description="最初は1つの入口を選び、関連分野は必要に応じてつなげます。" />
          <div className={hub.pillars}>
            {pillars.map((pillar) => (
              <Link key={pillar.href} href={pillar.href} className={hub.pillar}>
                <h3><DomainIcon domain={pillar.domain} size={38} />{pillar.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#4a6252]">{pillar.description}</p>
                <span className={hub.cta}>この領域へ進む <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </section>

        <section className={hub.section}>
          <div>
            <SectionTitle title="目的から選ぶ" description="やりたいことが決まっている場合は、目的に近い入口から始めます。" />
            <div className={hub.paths}>
              {purposeLinks.map((item) => (
                <Link key={item.title} href={item.href} className={hub.path}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className={hub.section}>
          <SectionTitle title="学習領域はつながっています" description="入口は分けますが、実務や試験では互いに接続して使います。" />
          <div className="mt-4 max-w-3xl">
            <p className="text-sm leading-7 text-[#4a6252]">
              QC・統計・生産管理は、いずれも経営工学を支える重要領域です。技術士 経営工学部門では、これらの知識を過去問・キーワード・答案骨子へ接続して学習します。
              最初の階層では学習領域を混ぜすぎず、目的に近い入口から順に進めます。
            </p>
          </div>
        </section>

        {recentGuides.length > 0 ? (
          <section className={hub.section}>
            <div>
              <SectionTitle title="最近追加されたコンテンツ" description="最近追加されたガイドを少しだけ表示します。体系的に探す場合は、上の学習領域から進んでください。" />
              <div className="mt-6 grid gap-x-8 md:grid-cols-2">
                {recentGuides.map((guide) => (
                  <Link key={guide.href} href={guide.href} className={hub.item}>
                    <div className="text-xs font-semibold text-[#6c5640]">{guide.category}</div>
                    <h3 className={hub.recentTitle}>{guide.title} <span aria-hidden="true">→</span></h3>
                    {guide.description ? <p className="mt-2 text-sm leading-7 text-[#4a6252]">{guide.description}</p> : null}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
    </>
  );
}

function SectionTitle({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <h2 className={hub.title}>{title}</h2>
      <p className="mt-2 max-w-3xl text-sm leading-7 text-[#4a6252]">{description}</p>
    </div>
  );
}
