import Link from "next/link";

import { primaryNavigation, siteIdentity } from "@/data/n-ie-lab";
import { socialChannels } from "@/data/site";

const supportLinks = [
  { label: "テーマハブ", href: "/themes" },
  { label: "お問い合わせ", href: "/contact" },
  { label: "参考資料", href: "/references" },
  { label: "ガイド一覧", href: "/guides" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-[#aebeb3] bg-[var(--tm-ink)] text-[#faf9f4] [&_a]:underline [&_a]:underline-offset-4 [&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-[#dfbc62]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="font-serif text-2xl font-bold text-[var(--tm-gold)]">{siteIdentity.name}</Link>
          <p className="text-sm text-[var(--tm-cream)]">{siteIdentity.subtitle}</p>
          <p className="mt-3 max-w-md text-sm leading-7 text-[#e8e5d9]">{siteIdentity.message}</p>
          <p className="mt-2 max-w-md text-sm leading-7 text-[#e8e5d9]">{siteIdentity.learningSummary}</p>
        </div>
        <nav aria-label="フッター主要リンク">
          <p className="text-sm font-bold text-white">サイトを使う</p>
          <ul className="mt-3 grid gap-2 text-sm text-[#e8e5d9]">
            {primaryNavigation.map((item) => (
              <li key={item.href}><Link href={item.href} prefetch={false} className="hover:text-white">{item.label}</Link></li>
            ))}
            <li><Link href="/services">ご相談・支援内容</Link></li>
          </ul>
        </nav>
        <nav aria-label="フッター補助リンク">
          <p className="text-sm font-bold text-white">関連情報</p>
          <ul className="mt-3 grid gap-2 text-sm text-[#e8e5d9]">
            {supportLinks.map((item) => (
              <li key={item.href}><Link href={item.href} className="hover:text-white">{item.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="SNS・外部メディア">
          <p className="text-sm font-bold text-white">SNS・外部メディア</p>
          <ul className="mt-3 grid gap-2 text-sm text-[#e8e5d9]">
            {socialChannels.map((channel) => (
              <li key={channel.name}>
                <a href={channel.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {channel.name} <span className="text-xs">@{channel.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-[#537367] px-4 py-5 text-center text-xs text-[#e8e5d9]">
        © {new Date().getFullYear()} {siteIdentity.name}
      </div>
    </footer>
  );
}
