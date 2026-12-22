// pages/_app.tsx
import type { AppProps } from "next/app";
import Script from "next/script";
import { gaId } from "@/lib/ga";
import type { NextPage } from "next";
import type { ReactElement, ReactNode } from "react";

// 全ページ共通スタイル（順序重要：ベース → KaTeX → ガイド拡張）
import "@/styles/globals.css";      // Tailwind 等のグローバル
import "katex/dist/katex.min.css";  // 数式（KaTeX）
import "@/styles/guide.css";        // ガイド統一様式（QAカード等）

import { AtlasCorners } from "@/components/site/AtlasCorners";
import atlas from "@/components/site/AtlasFront.module.css";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteSocialCard } from "@/components/site/SiteMeta";

// ページごとのレイアウト（getLayout）に対応する型
export type NextPageWithLayout = NextPage & {
  getLayout?: (_page: ReactElement) => ReactNode;
};

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

export default function MyApp({ Component, pageProps }: AppPropsWithLayout) {
  const page = <Component {...pageProps} />;

  return (
    <ErrorBoundary>
      <SiteSocialCard />
      {gaId && (
        <>
          <Script id="ga4-config" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gaId}');
          `}</Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
        </>
      )}
      <SiteHeader />
      <div className={atlas["atlas-page-frame"]}>
        <AtlasCorners kind="page" />
        {Component.getLayout ? Component.getLayout(page) : page}
      </div>
      <SiteFooter />
    </ErrorBoundary>
  );
}
