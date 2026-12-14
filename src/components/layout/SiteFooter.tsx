import Link from "next/link";

import { primaryNavigation, siteIdentity } from "@/data/n-ie-lab";
import { socialChannels } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--tm-gold)] bg-[var(--tm-ink)] text-[var(--tm-cream)] [&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-[var(--tm-gold)]">
      <div className="mx-auto grid max-w-6xl gap-7 px-5 py-8 sm:grid-cols-2 sm:gap-12">
        <div>
          <Link href="/" className="font-serif text-2xl font-bold text-[var(--tm-gold)]">{siteIdentity.name}</Link>
          <p className="text-sm">{siteIdentity.subtitle}</p>
          <p className="mt-3 max-w-md text-sm leading-7">{siteIdentity.message}</p>
          <p className="mt-2 max-w-md text-sm leading-7">{siteIdentity.learningSummary}</p>
        </div>
        <nav aria-label="サイトを使う">
          <h2 className="font-serif text-lg font-bold text-[var(--tm-gold)]">サイトを使う</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {[...primaryNavigation, { label: "用語索引（五十音・英数字）", href: "/glossary" }, { label: "ご相談・支援内容", href: "/services" }, { label: "お問い合わせ", href: "/contact" }].map(item => (
              <li key={item.href}><Link href={item.href} prefetch={false} className="inline-block py-1 underline-offset-4 hover:text-[var(--tm-gold)] hover:underline">{item.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-[#537367] px-4 py-5 text-center text-xs">
        <nav aria-label="SNS・外部メディア" className="mb-3 flex justify-center gap-4">
          {socialChannels.map(channel => (
            <a key={channel.name} href={channel.href} aria-label={channel.name + "（新しいタブで開く）"} target="_blank" rel="noopener noreferrer"
              className="grid h-11 w-11 place-items-center rounded border border-[var(--tm-gold)] bg-[var(--tm-cream)] hover:ring-2 hover:ring-[var(--tm-gold)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={"/images/home/social-pixel-" + channel.name.toLowerCase() + ".svg"} alt="" width={32} height={32} loading="lazy" />
            </a>
          ))}
        </nav>
        © {new Date().getFullYear()} {siteIdentity.name}
      </div>
    </footer>
  );
}
