import Link from "next/link";
import atlas from "./AtlasFront.module.css";
import { useEffect, type ReactNode } from "react";
import { AtlasCorners } from "./AtlasCorners";
import { WorldMap } from "./WorldMap";
import { DomainIcon } from "./DomainIcon";

import { glossaryIndexHref, termCategories, type TermCategory, type ThemeTag } from "@/data/term-hierarchy";
import { destinations, phases } from "@/data/workshop-phases";
import styles from "./WorkshopMap.module.css";

const subjects: Record<TermCategory, string> = {
  quality: "品質保証・設計品質・信頼性・QMS", production: "生産計画・IE・在庫管理・SCM・物流",
  data: "統計手法・管理図・実験計画・DX", csr: "技術者倫理・BCP・環境・人材育成",
};


export type HomeGlossaryField = {
  category: TermCategory;
  count: number;
  tags: ThemeTag[];
  examples: { label: string; href: string }[];
};

export function HomeFrame({ children }: { children: ReactNode }) {
  useEffect(() => {
    function restore() {
      const hash = location.hash.slice(1);
      const legacy = phases.find(phase => hash === "record-" + phase.id || hash === "station-" + phase.id);
      const id = legacy ? "term-" + legacy.id + "-" + (legacy.id === "design" ? 1 : 0) : hash;
      const link = document.getElementById(id);
      if (link instanceof HTMLAnchorElement && link.closest("#workshop") && !link.closest('[role="tabpanel"]')) {
        const details = link.closest("details");
        if (details) details.open = true;
        link.focus();
      }
    }
    restore();
    window.addEventListener("pageshow", restore);
    window.addEventListener("hashchange", restore);
    return () => {
      window.removeEventListener("pageshow", restore);
      window.removeEventListener("hashchange", restore);
    };
  }, []);

  return (
    <div className={atlas["atlas-page-frame"]} id="workshop" onClickCapture={event => {
      const link = event.target instanceof Element && event.target.closest("a");
      // The source history entry keeps focus recovery independent of the destination.
      if (link && link.id && !link.target && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        history.replaceState(history.state, "", "#" + link.id);
      }
    }}>
      <AtlasCorners kind="page" />
      <div className={styles.shell}>
        <header className={atlas.intro}>
          <h1 id="workshop-title">経営工学を「鳥の目」でつないでいく図解マップ。</h1>
          <div className={atlas.sublead}>
            <p>資格学習サポートから、実務の課題解決まで。</p>
            <Link href="/about">▶ TORINOMEについて詳しく</Link>
          </div>
        </header>
        <WorldMap />
        <Link href="/roadmaps" className={`torinome-frame ${atlas.banner}`}>
          <strong>▶ 資格マップ・合格ロードマップへ</strong>
          <span>技術士・QC検定・統計検定・生産管理</span>
        </Link>
      </div>
      {children}
    </div>
  );
}

export function WorkshopMap({ fields }: { fields: HomeGlossaryField[] }) {
  return (
    <div className={styles.mapBand}><div className={styles.shell}>
      <details className={styles.legacy}><summary>従来の4工程別の用語と出典</summary>
        <ol className={styles.road}>
          {phases.map((phase, index) => (
            <li key={phase.id}>
              <small className={styles.stage}>STAGE {index + 1}</small>
              <h3 id={"station-" + phase.id}><span id={"record-" + phase.id} />{phase.name}</h3>
              <p>{phase.role}</p>
              <ul className={styles.termLinks}>{phase.terms.map((term, i) => (
                <li key={term}><a id={`term-${phase.id}-${i}`} href={destinations[term]}>{term}</a></li>
              ))}</ul>
              <a id={`process-${phase.id}`} className={styles.processLink} href={glossaryIndexHref({ process: phase.id })}>この工程の用語を見る</a>
            </li>
          ))}
        </ol>
        <details className={styles.source}>
          <summary>四工程の区分と出典</summary>
          <p>前後の仕事を関連するプロセスとして捉えるのは、ISO 9001の基礎にある<a href="https://www.iso.org/quality-management/principles">プロセスアプローチ（ISO）</a>の考え方です。四工程は規格の指定ではなく、当ラボの学習用の区分です。</p>
        </details>
      </details>

      <section id="learning-areas" className={styles.section} aria-labelledby="fields-title">
        <h2 className="pixel-heading" id="fields-title">4つの分野から探す</h2>
        <p className={styles.deck}>分野を選ぶと、その分野の用語索引が開きます。</p>
        <ul className={styles.fields}>{fields.map(({ category, count, examples }) => (
          <li key={category} className={styles.gridPaper}>
            <div className={styles.fieldHead}>
              <DomainIcon domain={category === "quality" ? "design-qa" : category} size={24} />
              <h3><a id={"field-" + category} href={glossaryIndexHref({ category })}>{termCategories[category]}</a></h3>
              <span className={styles.fieldCount}>{count}語</span>
            </div>
            <p className={styles.themeExamples}>{subjects[category]}</p>
            <ul className={styles.termLinks}>{examples.map(({ label, href }, index) => (
              <li key={label}><a id={`field-term-${category}${index ? "-" + index : ""}`} href={href}>{label}</a></li>
            ))}</ul>
          </li>
        ))}</ul>
        <p className={styles.hubLinks}>
          <a href={glossaryIndexHref()}>すべてのキーワードを見る</a>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a id="open-theme-hub" href="/themes">テーマハブを見る</a>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a id="open-improvement" href="/themes/improvement">分野をまたぐ「改善」の教材を見る</a>
        </p>
      </section>
    </div></div>
  );
}
