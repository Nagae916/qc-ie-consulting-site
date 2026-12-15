import { MascotPair } from "@/components/site/MascotPair";
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import { HomeFrame } from "@/components/site/WorkshopMap";
import { FieldUpdates } from "@/components/site/FieldUpdates";
import highlights from "../data/sns-highlights.json";
import updates from "@/data/.catalog/home-updates.json";
import styles from "@/components/site/WorkshopMap.module.css";
import Link from "next/link";

import { SiteMeta } from "@/components/site/SiteMeta";
import { siteIdentity } from "@/data/n-ie-lab";
import { featuredExternalArticles, socialChannels } from "@/data/site";

const homeDescription = "品質・生産・データ・CSRをつなぐ経営工学メディア。用語索引、ものづくりの工程、ケースやツールから学べます。";

export const getStaticProps = (() => ({
  revalidate: 1800,
  props: {
    entries: [
      { title: "資格ロードマップ", href: "/roadmaps", hint: "4資格の進路" },
      { title: "用語索引", href: "/glossary", hint: "五十音・英数順" },
      { title: "キーワード検索", href: "/guides/engineer/keywords#term-index", hint: "条件で絞る" },
      { title: "7領域マップ", href: "/#process-board", hint: "仕事から探す" },
    ],
  },
})) satisfies GetStaticProps;

const channels = [
  ["note", "背景の詳説や、技術士試験の考え方など長めの記事をまとめています。"],
  ["X", "日々の現場の気づきや、サイト更新のお知らせを発信しています。"],
  ["Instagram", "スマホでさっと見返せる1枚図解を中心に投稿しています。"],
] as const;


export default function HomePage({ entries }: InferGetStaticPropsType<typeof getStaticProps>) {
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
          <section className={styles.journal} aria-labelledby="home-updates"><div className={styles.shell}>
            <h2 id="home-updates">SNS・外部メディア</h2>
            <div className={styles.channels} id="home-media">
              {channels.map(([name, description]) => {
                const channel = socialChannels.find(c => c.name === name);
                if (!channel) return null;
                const item = name === "note" ? featuredExternalArticles[0] : highlights[name];
                return <div className={styles.channel} key={name}>
                  <h3 id={name === "note" ? "home-note" : undefined}><a href={channel.href} target="_blank" rel="noopener noreferrer">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={"/images/home/social-pixel-" + name.toLowerCase() + ".svg"} alt="" width={44} height={44} loading="lazy" />
                    <strong>{name} <small>@{channel.handle}</small></strong>
                  </a></h3><p>{description}</p>
                  {item && <a className={styles.highlight} href={item.href || channel.href} target="_blank" rel="noopener noreferrer">
                    {"image" in item && item.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={item.image} alt="" width={64} height={64} loading="lazy" />
                    )}
                    <span>
                      <small>{item.publishedAt
                        ? <time dateTime={item.publishedAt}>{item.publishedAt.replace("T", " ").slice(0, 16)}</time>
                        : item.href ? "ピックアップ" : "プロフィール"}</small>
                      {item.title}
                    </span>
                    <span aria-hidden="true">↗</span>
                  </a>}
                </div>;
              })}
            </div>
          </div></section>
          <FieldUpdates {...updates} />
          <nav className={styles.shortcuts} aria-label="学習の入口">
            {entries.map(item => <Link key={item.href} prefetch={false} href={item.href}>
              {item.title}<small>{item.hint}</small>
            </Link>)}
          </nav>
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
