import Link from "next/link";
import { useRouter } from "next/router";
import { primaryNavigation, siteIdentity } from "@/data/n-ie-lab";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const { asPath } = useRouter();
  const path = asPath.split(/[?#]/)[0];
  function current(href:string) {
    if (asPath === href || (path !== "/" && path === href.split("#")[0])) return "page";
    if ((href === "/roadmaps" && /^\/guides\/(engineer|stat|qc|production)$/.test(path ?? "")) ||
        (href === "/#home-practice" && /^\/(tools|cases)(\/|$)/.test(path ?? ""))) return "location";
    return undefined;
  }
  const links = primaryNavigation.map(item =>
    <Link key={item.href} href={item.href} prefetch={false} aria-current={current(item.href)}>{item.label}</Link>);
  return <header className={styles.header}>
    <div className={styles.bar}>
      <Link className={styles.brand} href="/">
        <strong>{siteIdentity.name}</strong><span>{siteIdentity.subtitle}</span>
      </Link>
      <nav className={styles.desktop} aria-label="主要ナビゲーション">{links}</nav>
      <Link href="/services" className={`torinome-frame ${styles.cta}`}>
        <span className="sm:hidden">ご相談</span><span className="hidden sm:inline">ご相談・支援内容</span>
      </Link>
      <details key={asPath} className={styles.menu}>
        <summary>メニュー</summary>
        <nav aria-label="モバイルナビゲーション" onClick={e=>e.currentTarget.closest("details")?.removeAttribute("open")}>
          {links}<Link href="/themes">テーマハブ</Link><Link href="/contact">お問い合わせ</Link>
        </nav>
      </details>
    </div>
  </header>;
}
