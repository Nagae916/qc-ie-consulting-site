import Link from "next/link";
import atlas from "./AtlasFront.module.css";
import { useEffect, type ReactNode } from "react";
import { WorldMap } from "./WorldMap";

import { glossaryIndexHref, indexPath } from "@/data/term-hierarchy";
import { destinations, phases } from "@/data/workshop-phases";
import styles from "./WorkshopMap.module.css";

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
    <div id="workshop" onClickCapture={event => {
      const link = event.target instanceof Element && event.target.closest("a");
      // The source history entry keeps focus recovery independent of the destination.
      if (link && link.id && !link.target && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        history.replaceState(history.state, "", "#" + link.id);
      }
    }}>
      <div className={styles.shell}>
        <header className={atlas.intro}>
          <h1 id="workshop-title">経営工学を「鳥の目」でつないでいく図解マップ。</h1>
          <div className={atlas.sublead}>
            <p>資格学習サポートから、実務の課題解決まで。</p>
            <Link href="/about">▶ TORINOMEについて詳しく</Link>
          </div>
        </header>
        <form className={atlas.search} action={indexPath + "#term-index"} method="get" role="search" aria-label="キーワード索引">
          <label className="sr-only" htmlFor="home-query">キーワード検索</label>
          <input id="home-query" type="search" name="q" maxLength={120} placeholder="キーワード検索（例：管理図、MTTR）" />
          <button type="submit">検索</button>
        </form>
        <WorldMap />
        <Link href="/roadmaps" className={`torinome-frame ${atlas.banner}`}>
          <strong>▶ 資格マップ・合格ロードマップへ</strong>
          <span>技術士・QC検定・統計検定・生産管理</span>
        </Link>
      </div>
      <LegacyProcessLinks />
      {children}
    </div>
  );
}

function LegacyProcessLinks() {
  return (
    <div className={atlas.legacyTarget}><div className={styles.shell}>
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

    </div></div>
  );
}
