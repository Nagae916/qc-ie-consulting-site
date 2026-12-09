import Link from "next/link";

import { primaryNavigation, siteIdentity } from "@/data/n-ie-lab";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--tm-muted)] bg-[var(--tm-cream)] [&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-[#854722]">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-3 py-3 sm:gap-4 sm:px-4">
        <Link href="/" className="mr-auto min-w-0 text-[var(--tm-ink)] hover:text-teal-800">
          <span className="flex items-center gap-1 sm:gap-2 whitespace-nowrap font-[Arial,sans-serif] text-xs font-extrabold leading-tight min-[375px]:text-sm sm:text-lg">
            <span aria-hidden="true" className="flex -skew-x-12 items-end gap-[3px]">
              <i className="h-3 w-1 bg-[#165e58]" /><i className="h-[18px] w-1 bg-[#52656a]" /><i className="h-[22px] w-1 bg-[#aa8331]" />
            </span>トリノメ ― 経営工学図解ラボ ―
          </span>
          <span className="hidden text-[10px] leading-4 text-[#4e655c] min-[375px]:block sm:text-xs">{siteIdentity.learningSummary}</span>
        </Link>

        <nav className="hidden items-center gap-1 text-sm lg:flex" aria-label="主要ナビゲーション">
          {primaryNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              className="rounded-md px-3 py-2 font-semibold text-slate-700 hover:bg-slate-100 hover:text-teal-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/services" className="torinome-frame inline-flex min-h-11 shrink-0 items-center whitespace-nowrap bg-[var(--tm-cream)] px-2.5 text-sm font-bold text-[var(--tm-ink)] hover:bg-[var(--tm-sage)] sm:px-3">
          <span className="sm:hidden">ご相談</span><span className="hidden sm:inline">ご相談・支援内容</span>
        </Link>

        <details className="relative shrink-0 lg:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center whitespace-nowrap rounded border border-[#537367] px-2.5 text-sm font-bold text-[#203d36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#854722] [&::-webkit-details-marker]:hidden">
            メニュー
          </summary>
          <nav
            className="absolute right-0 mt-2 w-64 max-w-[calc(100vw_-_1.5rem)] rounded border border-[#aebeb3] bg-[var(--tm-cream)] p-2 shadow-lg"
            aria-label="モバイルナビゲーション"
          >
            {primaryNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className="block rounded-md px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-teal-700"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-slate-100 pt-2">
              <Link href="/themes" className="block rounded-md px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100">
                テーマハブ
              </Link>
              <Link href="/contact" className="block rounded-md px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100">
                お問い合わせ
              </Link>
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
