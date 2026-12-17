import { useEffect, useRef, useState } from "react";
import { indexPath } from "@/data/term-hierarchy";
import Link from "next/link";
import { useRouter } from "next/router";
import { primaryNavigation } from "@/data/n-ie-lab";
import { siteIdentity } from "@/data/n-ie-lab";
import styles from "./SiteHeader.module.css";

function SearchIcon() {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg>;
}

function HeaderSearch({ closeMenu }: { closeMenu: () => void }) {
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (open) input.current?.focus(); }, [open]);

  return <div className={styles.search} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }} onKeyDown={event => {
    if (open && event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      toggle.current?.focus();
    }
  }}>
    <button type="button" className={styles.searchToggle} ref={toggle} aria-label="キーワード検索" aria-controls="header-search" aria-expanded={open}
      onClick={() => { closeMenu(); setOpen(!open); }}><SearchIcon /></button>
    <form id="header-search" className={styles.searchForm} data-open={open}
      action={indexPath + "#term-index"} method="get" role="search" aria-label="キーワード索引">
      <input ref={input} aria-label="検索する用語" type="search" name="q" placeholder="用語を検索…" maxLength={120} />
      <button type="submit" aria-label="検索を実行" title="検索を実行"><SearchIcon /></button>
    </form>
  </div>;
}

export function SiteHeader() {
  const menu = useRef<HTMLDetailsElement>(null);
  const { asPath } = useRouter();
  const path = asPath.split(/[?#]/)[0];
  function current(href:string) {
    if (asPath === href || (path !== "/" && path === href.split("#")[0])) return "page";
    if (href === "/roadmaps" && /^\/guides\/(engineer|stat|qc|production)$/.test(path ?? "")) return "location";
    return undefined;
  }
  const links = primaryNavigation.map(item =>
    <Link key={item.href} href={item.href} prefetch={false} aria-current={current(item.href)}>{item.label}</Link>);
  return <header className={styles.header}>
    <div className={styles.bar}>
      <Link className={styles.brand} href="/">
        <span>{siteIdentity.name}<small>経営工学図解ラボ</small></span>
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
