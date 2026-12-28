import Head from "next/head";

import { siteIdentity } from "@/data/n-ie-lab";

type JsonLdValue = Record<string, unknown> | Array<Record<string, unknown>>;

type SiteMetaProps = {
  title?: string;
  description?: string;
  path?: string;
  type?: "website" | "article";
  noIndex?: boolean;
  jsonLd?: JsonLdValue;
};

const toAbsoluteUrl = (value: string) =>
  value.startsWith("http") ? value : `${siteIdentity.siteUrl}${value.startsWith("/") ? value : `/${value}`}`;

// PR #32: 2027年1月まで凍結。観測中の5ページは従来の英字サフィックスを維持。
const frozenTitlePaths = new Set([
  "/guides/engineer/psi-management",
  "/guides/stat/anova",
  "/guides/qc/mttf",
  "/guides/qc/mtbf",
  "/guides/engineer/group-technology",
]);

function documentTitle(path: string, title: string) {
  if (path === "/") return "トリノメ（TORINOME）｜経営工学・品質管理の図解ラボ";

  const base = title.trim().replace(
    /(?:\s*[|｜–—-]\s*(?:N-IE(?: QC)? Lab|トリノメ(?: 経営工学図解ラボ)?|TORINOME))+$/iu, "",
  );
  return `${base} | ${frozenTitlePaths.has(path) ? "TORINOME" : "トリノメ"}`;
}

export function breadcrumbList(items: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], index) => ({
      "@type": "ListItem", position: index + 1, name, item: toAbsoluteUrl(path),
    })),
  };
}

export function SiteSocialCard() {
  const imageUrl = toAbsoluteUrl("/images/og-torinome-v24.png");
  return (
    <Head>
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={imageUrl} />
    </Head>
  );
}

export function SiteMeta({
  title,
  description = siteIdentity.description,
  path = "/",
  type = "website",
  noIndex = false,
  jsonLd,
}: SiteMetaProps) {
  const pageTitle = documentTitle(path, title ?? siteIdentity.learningSummary);
  const canonical = toAbsoluteUrl(path);

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="16x16 32x32 48x48" />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <meta name="robots" content={noIndex ? "noindex,nofollow" : "index,follow"} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteIdentity.name} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}
    </Head>
  );
}

export const absoluteUrl = toAbsoluteUrl;
