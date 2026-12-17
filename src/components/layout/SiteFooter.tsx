import Link from "next/link";

import { siteIdentity } from "@/data/n-ie-lab";
import { socialChannels } from "@/data/site";
import { SiteLogo } from "./SiteLogo";
import s from "./SiteFooter.module.css";

const footerChannels = [
  ...socialChannels,
  { name: "TikTok", href: "https://www.tiktok.com/@torinome_ie" },
];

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
    description: "製造業の課題を、現場と社内勉強会の視点から図解と計算ツールにまとめています。",
    links: [
      { label: "運営者・制作方針", href: "/about" },
      { label: "ご相談・支援領域", href: "/services" },
      { label: "お問い合わせ", href: "/contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className={s.footer}>
      <div className={s.columns}>
        <div className={s.brand}>
          <Link href="/"><SiteLogo /></Link>
        </div>
        {sections.map(({ heading, description, links }) => (
          <nav key={heading} aria-label={heading}>
            <h2 id={description ? "home-portfolio" : undefined}>{heading}</h2>
            {description && <p>{description}</p>}
            <ul>
              {links.map(({ label, href }) => (
                <li key={href}>
                  <Link id={href === "/services" ? "open-services" : undefined} href={href} prefetch={false}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className={s.bar}>
        <nav aria-label="SNS・外部メディア">
          {footerChannels.map(channel => (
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
