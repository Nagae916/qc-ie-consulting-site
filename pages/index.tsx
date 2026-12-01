import { MascotPair } from "@/components/site/MascotPair";
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import { HomeFrame, WorkshopMap, type HomeGlossaryField } from "@/components/site/WorkshopMap";
import styles from "@/components/site/WorkshopMap.module.css";
import Link from "next/link";
import { allGuides, type Guide } from "contentlayer/generated";

import { SiteMeta } from "@/components/site/SiteMeta";
import {
  homeLearningGuides,

  siteIdentity,
} from "@/data/n-ie-lab";
import { featuredExternalArticles, socialChannels } from "@/data/site";
import { displayTerm, glossaryIndexHref, indexPath, termCategories, type TermCategory, type ThemeTag } from "@/data/term-hierarchy";
import { isPublishedGuideStatus } from "@/lib/frontmatter-normalization";
import { keywordsSummary } from "@/data/keywords-summary";
import { qualificationLabels, pastExams } from "@/data/exams/routes";

type JournalEntry = {
  id: string;
  kind: "update" | "insight";
  publishedOn: string;
  title: string;
  summary: string;
  href: string;
  externalLinks?: { channel: string; href: string }[];
};

type HomeData = {
  contentItems: JournalEntry[];
  fields: HomeGlossaryField[];
};

const showcase: Record<TermCategory, { tags: ThemeTag[]; terms: string[] }> = {
  quality: { tags: ["qms", "methods"], terms: ["是正処置", "品質機能展開（QFD）"] },
  production: { tags: ["planning", "logistics"], terms: ["SMED", "生産計画"] },
  data: { tags: ["methods", "digital"], terms: ["仮説検定", "実験計画法"] },
  csr: { tags: ["risk", "sustainability"], terms: ["LCA", "ガバナンス"] },
};

const homeDescription = "品質・生産・データ・CSRをつなぐ経営工学メディア。用語索引、ものづくりの工程、ケースやツールから学べます。";

const getGuideHref = (guide: Guide) => {
  const url = (guide as { url?: unknown }).url;
  if (typeof url === "string" && url.startsWith("/guides/")) return url;
  const exam = String((guide as { exam?: unknown }).exam ?? "qc");
  const slug = String((guide as { slug?: unknown }).slug ?? guide._raw.flattenedPath.split("/").pop() ?? "");
  return `/guides/${exam}/${slug}`;
};

// Only authored editorial dates belong in the journal; file mtimes are not publication dates.
const publicationDate = (guide: Guide) => (guide.updatedAt || guide.date || "").slice(0, 10);

export const getStaticProps: GetStaticProps<HomeData> = async () => {
  const published = allGuides.filter((guide) => isPublishedGuideStatus((guide as { status?: unknown }).status));
  const fields = (Object.keys(termCategories) as TermCategory[]).map(category => {
    const members = keywordsSummary.filter(term => term.category === category);
    const examples = showcase[category].terms.map(label => {
      const term = members.find(member => member.title === label);
      if (!term) throw new Error("Home glossary example does not match its category: " + label);
      return { label: displayTerm(term.title), href: term.href };
    });
    return { category, count: members.length, tags: showcase[category].tags, examples };
  });
  const contentItems: JournalEntry[] = published.filter(g => /^\d{4}-\d\d-\d\d$/.test(publicationDate(g)))
    .sort((a, b) => publicationDate(b).localeCompare(publicationDate(a)) || getGuideHref(a).localeCompare(getGuideHref(b)))
    .slice(0, 4).map(guide => ({
      id: guide._raw.flattenedPath, kind: "update", publishedOn: publicationDate(guide),
      title: guide.title, summary: guide.description || "", href: getGuideHref(guide),
    }));
  return {
    props: {
      contentItems,
      fields,
    },
    revalidate: 1800,
  };
};

const exams = Object.entries(qualificationLabels);
const channels = [
  ["note", "背景の詳説や、技術士試験の考え方など長めの記事をまとめています。"],
  ["X", "日々の現場の気づきや、サイト更新のお知らせを発信しています。"],
  ["Instagram", "スマホでさっと見返せる1枚図解を中心に投稿しています。"],
] as const;


export default function HomePage({ contentItems, fields }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <SiteMeta
        description={homeDescription}
        path="/"
        jsonLd={[
          { "@context": "https://schema.org", "@type": "WebSite", name: siteIdentity.name, url: siteIdentity.siteUrl, description: homeDescription },
          { "@context": "https://schema.org", "@type": "Organization", name: siteIdentity.name, url: siteIdentity.siteUrl },
        ]}
      />
      <main id="main-content" className={styles.home}>
        <HomeFrame>
          <div className={styles.entryBand}><div className={styles.shell}>
            <form className={styles.search} action={indexPath + "#term-index"} method="get" role="search" aria-label="用語索引">
              <label htmlFor="home-query">キーワード検索</label>
              <div><input id="home-query" type="search" name="q" placeholder="例：管理図、MTTR" maxLength={120} /><button type="submit">検索</button></div>
              <a id="open-index" href={glossaryIndexHref()}>用語索引を開く</a>
            </form>
            <section aria-labelledby="home-practice" className={styles.featured}>
              <div className={styles.previewHead}><h2 className="pixel-heading" id="home-practice">学習ツール・教材一覧</h2><a href="#more-guides">一覧を見る ↓</a></div>
              <div className={styles.previewRow} id="open-works">{homeLearningGuides.slice(0, 2).map(item =>
                <article key={item.href}><a id={"sample-" + item.sample} href={item.href}>
                  <svg viewBox="0 0 200 56" aria-hidden="true" focusable="false"><use href={"/images/home/work-samples.svg#mini-" + item.sample} /></svg>
                  <strong>{item.title}</strong><small>{item.sample === 3 ? "稼働 1,000時間 ／ 停止 20時間" : "管理限界を超えた点を探す"}</small>
                </a></article>)}</div>
            </section>
            <p className={styles.trust}>参照した規格や過去問の出典を明示 ／ 実務の判断プロセスと計算ツールを公開 <Link prefetch={false} href="/references">参考資料</Link>・<Link prefetch={false} href="/about">編集方針を見る</Link></p>
          </div></div>

          <section className={styles.workBand} aria-labelledby="more-guides"><div className={styles.shell}>
            <h2 id="more-guides">ほかの教材・ツール</h2>
            <div className={styles.works}>{homeLearningGuides.slice(2).map(item => (
              <article key={item.href}>
                <svg viewBox="0 0 100 70" aria-hidden="true" focusable="false"><use href={"/images/home/work-samples.svg#sample-" + item.sample} /></svg>
                <div><h3>{item.heading}</h3><a id={"sample-" + item.sample} href={item.href}>{item.title}</a><p>{item.description}</p></div>
              </article>
            ))}</div>
            <p className={styles.hubLinks}><Link prefetch={false} href="/cases">ケース一覧</Link><Link prefetch={false} href="/tools">ツール一覧</Link><Link prefetch={false} href="/guides">ガイド一覧</Link><Link prefetch={false} href="/guides/engineer/process-capability">工程能力のガイド</Link></p>
          </div></section>

          <WorkshopMap fields={fields} />

          <section className={styles.examBand} aria-labelledby="home-qualifications"><div className={styles.shell}>
            <h2 className="pixel-heading" id="home-qualifications">資格から探す</h2>
            <p className={styles.deck}>資格別の学習ガイドと過去問はこちら。</p>
            <div className={styles.exams}>{exams.map(([href, [title, action]]) => {
              return <article key={href}><h3>{title}</h3>
                <p className={styles.hubLinks}>{action ? <a href={href}>{action}</a> : <><a href={href}>技術士の学習ガイド</a><a id="open-exams" href={pastExams}>過去問ナビ</a><Link prefetch={false} href="/guides/engineer/keyword-priority-100">重要キーワード100</Link></>}
                {href === "/guides/stat" && <Link prefetch={false} href="/guides/stat/ds-certification-roadmap">DS発展のロードマップ</Link>}</p>
              </article>;
            })}</div>
            <p className={styles.hubLinks}><Link id="open-learning" prefetch={false} href="/learn">資格学習ハブ</Link><Link prefetch={false} href="/learn#tes">TES（繊維製品品質管理士）</Link></p>
          </div></section>

          <section className={styles.journal} aria-labelledby="home-updates"><div className={styles.shell}>
            <h2 className="pixel-heading" id="home-updates">更新・発信</h2>
            <div className={styles.columns}><div><h3>トリノメの更新・考察メモ</h3><ul>{contentItems.map(item => (
              <li key={item.id}><small><time dateTime={item.publishedOn}>{item.publishedOn}</time>　{item.kind === "insight" ? "考察メモ" : "ガイド"}</small><a href={item.href}>{item.title}</a>
                {item.externalLinks?.map(link => <a key={link.href} href={link.href}>{link.channel}で読む</a>)}</li>
            ))}</ul><Link prefetch={false} href="/guides">すべてのガイドを見る</Link></div>
              <section className={styles.media} aria-labelledby="home-media"><h3 id="home-media">SNS・外部メディア</h3>
                {channels.map(([name, description]) => {
                  const channel = socialChannels.find(c => c.name === name);
                  if (!channel) return null;
                  return <div className={styles.channel} key={name}>
                    <h4 id={name === "note" ? "home-note" : undefined}><a href={channel.href} target="_blank" rel="noreferrer">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={"/images/home/social-pixel-" + name.toLowerCase() + ".svg"} alt="" width={44} height={44} loading="lazy" />
                      <strong>{name} <small>@{channel.handle}</small></strong>
                    </a></h4><p>{description}</p>
                    {name === "note" && <ul aria-label="noteの記事から">{featuredExternalArticles.slice(0, 2).map(item =>
                      <li key={item.href}><time dateTime={item.publishedAt}>{item.publishedAt}</time> <a href={item.href} target="_blank" rel="noreferrer">{item.title}</a></li>
                    )}</ul>}
                  </div>;
                })}
              </section>
            </div>
          </div></section>
          <section className={styles.aboutBand} aria-labelledby="home-portfolio"><div className={styles.shell}>
            <div className={styles.byline}><div>
              <MascotPair decorative />
              <h2 id="home-portfolio">このサイトについて</h2></div><div>
              <p>製造業の課題を、現場と社内勉強会の視点から図解と計算ツールにまとめています。</p>
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <p className={styles.hubLinks}><Link prefetch={false} href="/about">運営者・制作方針（About）</Link><a id="open-services" href="/services">支援領域（Services）</a><Link prefetch={false} href="/contact">お問い合わせ</Link></p>
            </div></div>
          </div></section>
        </HomeFrame>
      </main>
    </>
  );
}
