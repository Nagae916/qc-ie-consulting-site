import { useEffect, useMemo, useRef, useState } from "react";
import { loadSearchIndex, searchTerms } from "@/lib/searchTerms";
import { indexPath } from "@/data/term-hierarchy";
import Link from "next/link";
import { useRouter } from "next/router";
import { primaryNavigation } from "@/data/n-ie-lab";
import { SiteLogo } from "./SiteLogo";
import styles from "./SiteHeader.module.css";

function SearchIcon() {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg>;
}

function HeaderSearch({ closeMenu }: { closeMenu: () => void }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState<Awaited<ReturnType<typeof loadSearchIndex>>>();
  const [query, setQuery] = useState("");
  const [suggest, setSuggest] = useState(false);
  const [active, setActive] = useState(-1);
  const [failed, setFailed] = useState(false);
  const results = useMemo(() => index ? searchTerms(index, query) : [], [index, query]);
  const visible = suggest && !!query.trim();
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (open) input.current?.focus(); }, [open]);

  useEffect(() => {
    if (active < 0) list.current?.scrollTo(0, 0);
    else list.current?.children[active]?.scrollIntoView({block: "nearest"});
  }, [active, query]);

  function showSuggestions() {
    setSuggest(true);
    setActive(-1);
    if (!index) {
      setFailed(false);
      void loadSearchIndex().then(setIndex, () => setFailed(true));
    }
  }

  return <div className={styles.search} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setSuggest(false);
      setOpen(false);
    }
  }} onKeyDown={event => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Escape") {
      event.preventDefault();
      setSuggest(false);
      if (open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }
  }}>
    <button type="button" className={styles.searchToggle} ref={toggle} aria-label="キーワード検索" aria-controls="header-search" aria-expanded={open}
      onClick={() => { closeMenu(); setSuggest(false); setOpen(!open); }}><SearchIcon /></button>
    <form id="header-search" className={styles.searchForm} data-open={open}
      action={indexPath + "#term-index"} method="get" role="search" aria-label="キーワード索引">
      <input ref={input} aria-label="検索する用語" type="search" name="q" placeholder="用語を検索…" maxLength={120}
        role="combobox" aria-autocomplete="list" aria-expanded={visible && results.length > 0}
        aria-controls={visible && results.length ? "term-suggestions" : undefined}
        aria-activedescendant={visible && results[active] ? "suggestion-" + active : undefined}
        onFocus={showSuggestions}
        onChange={event => { setQuery(event.currentTarget.value); showSuggestions(); }}
        onKeyDown={event => {
          if (event.nativeEvent.isComposing || !results.length) return;
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setSuggest(true);
            const next = event.key === "ArrowDown" ? active + 1 : active - 1;
            setActive(next < 0 ? results.length - 1 : next % results.length);
          } else if (visible && active >= 0 && event.key === "Enter") {
            event.preventDefault();
            list.current?.querySelector<HTMLAnchorElement>("#suggestion-" + active)?.click();
          }
        }} />
      <button type="submit" aria-label="検索を実行" title="検索を実行"><SearchIcon /></button>
      {visible && (results.length ?
        <div id="term-suggestions" ref={list} role="listbox" aria-label="用語候補" className={styles.suggestions}>
          {results.map((term, i) => (
            <a key={term.id} id={"suggestion-" + i} href={term.href} tabIndex={-1}
              role="option" aria-selected={active === i} onMouseDown={e => e.preventDefault()}>
              <strong>{term.title}</strong><span>{term.domain}</span>
              <small>{term.summary}</small>
            </a>
          ))}
        </div> :
        <div role="status" className={styles.suggestions}>
          {failed ? "候補を取得できません。検索ボタンで索引へ移動できます。" : index ? "該当する用語はありません" : "検索中…"}
        </div>)}
    </form>
  </div>;
}

export function SiteHeader() {
  const menu = useRef<HTMLDetailsElement>(null);
  const { asPath } = useRouter();
  const path = asPath.split(/[?#]/)[0];
  function current(href:string) {
    if (asPath === href || (path !== "/" && path === href.split("#")[0])) return "page";
    if (href === "/#exam-quest" && (path?.startsWith("/roadmaps/") || /^\/guides\/(engineer|stat|qc|production)$/.test(path ?? ""))) return "location";
    return undefined;
  }
  const links = primaryNavigation.map(item =>
    <Link key={item.href} href={item.href} prefetch={false} aria-current={current(item.href)}>{item.label}</Link>);
  return <header className={styles.header}>
    <div className={styles.bar}>
      <Link className={styles.brand} href="/">
        <SiteLogo />
      </Link>
      <nav className={styles.desktop} aria-label="主要ナビゲーション">{links}</nav>
      <HeaderSearch key={asPath} closeMenu={() => { if (menu.current) menu.current.open = false; }} />
      <Link href="/services" className={`torinome-frame ${styles.cta}`}>
        <span className="sm:hidden">ご相談</span><span className="hidden sm:inline">ご相談・支援内容</span>
      </Link>
      <details ref={menu} key={"menu-" + asPath} className={styles.menu}>
        <summary>メニュー</summary>
        <nav aria-label="モバイルナビゲーション" onClick={e=>e.currentTarget.closest("details")?.removeAttribute("open")}>
          {links}
        </nav>
      </details>
    </div>
  </header>;
}
