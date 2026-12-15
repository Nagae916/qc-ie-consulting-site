import Link from "next/link";

import { siteIdentity } from "@/data/n-ie-lab";
import { socialChannels } from "@/data/site";
import s from "./SiteFooter.module.css";

const sections = [
  {
    heading: "学ぶ",
    links: [
      { label: "用語索引", href: "/glossary" },
      { label: "キーワード検索", href: "/guides/engineer/keywords#term-index" },
      { label: "資格ロードマップ", href: "/roadmaps" },
      { label: "トリノメ日記・ニュース", href: "/notes" },
    ],
  },
  {
    heading: "ラボについて",
    links: [
      { label: "ラボについて", href: "/about" },
      { label: "ご相談・支援内容", href: "/services" },
      { label: "お問い合わせ", href: "/contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className={s.footer}>
      <div className={s.columns}>
        <div className={s.brand}>
          <Link href="/">{siteIdentity.name}</Link>
          <p>{siteIdentity.subtitle}</p>
        </div>
        {sections.map(({ heading, links }) => (
          <nav key={heading} aria-label={heading}>
            <h2>{heading}</h2>
            <ul>
              {links.map(({ label, href }) => (
                <li key={href}><Link href={href} prefetch={false}>{label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className={s.bar}>
        <nav aria-label="SNS・外部メディア">
          {socialChannels.map(channel => (
            <a key={channel.name} href={channel.href} aria-label={channel.name + "（新しいタブで開く）"}
              target="_blank" rel="noopener noreferrer">
              <span aria-hidden="true" style={{ maskImage: "url(/images/home/social-pixel-" + channel.name.toLowerCase() + ".svg)" }} />
            </a>
          ))}
        </nav>
        <small>© {new Date().getFullYear()} {siteIdentity.name}</small>
      </div>
    </footer>
  );
}
