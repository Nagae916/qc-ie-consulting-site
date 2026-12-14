// pages/_app.tsx
import type { AppProps } from "next/app";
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
      <SiteHeader />
      <div className={atlas["atlas-page-frame"]}>
        <AtlasCorners kind="page" />
        {Component.getLayout ? Component.getLayout(page) : page}
      </div>
      <SiteFooter />
    </ErrorBoundary>
  );
}
