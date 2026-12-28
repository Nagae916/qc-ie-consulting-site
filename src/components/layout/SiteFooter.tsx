import Link from "next/link";

import { siteIdentity } from "@/data/n-ie-lab";
import { socialChannels } from "@/data/site";
import { SOCIAL_PROFILES } from "@/data/social";
import { SiteLogo } from "./SiteLogo";
import s from "./SiteFooter.module.css";

const footerChannels = [
  ...socialChannels,
  { name: "TikTok", href: SOCIAL_PROFILES.TikTok },
];

const sections = [
  {
    heading: "学ぶ",
    links: [
      { label: "用語索引", href: "/glossary" },
      { label: "キーワード検索", href: "/guides/engineer/keywords#term-index" },
      { label: "資格学習", href: "/#exam-quest" },
      { label: "トリノメ日記・ニュース", href: "/notes" },
    ],
  },
  {
    heading: "サイトについて",
    id: "home-portfolio",
    links: [
      { label: "このサイトについて", href: "/about" },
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
          <p>製造業の課題を、現場と社内勉強会の視点から図解と計算ツールにまとめています。</p>
        </div>
        {sections.map(({ heading, id, links }) => (
          <nav key={heading} aria-label={heading}>
            <h2 id={id}>{heading}</h2>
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
