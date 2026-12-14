import Link from "next/link";

import { SectionHeading } from "@/components/site/SectionHeading";
import { SiteMeta } from "@/components/site/SiteMeta";
import { siteIdentity, themes } from "@/data/n-ie-lab";
import { socialChannels } from "@/data/site";

const workingPrinciples = [
  "個別手法を並べるだけでなく、品質・納期・在庫・原価・組織の関係を示す",
  "結論だけでなく、制約、根拠、判断過程、適用範囲を残す",
  "解説を、図解、ケース、チェックリスト、計算・演習ツールへ変換する",
  "実務と資格学習を分断せず、相互に理解を深める",
] as const;

export default function AboutPage() {
  return (
    <>
      <SiteMeta title="このラボについて" description={siteIdentity.description} path="/about" />
      <main id="main-content" className="min-h-screen bg-slate-50 text-slate-900">
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-14">
            <p className="text-xs font-bold uppercase text-teal-700">About</p>
            <h1 className="mt-3 text-4xl font-black md:text-5xl">{siteIdentity.name}について</h1>
            <p className="mt-5 max-w-3xl text-xl font-bold leading-9 text-slate-800">{siteIdentity.message}</p>
            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">{siteIdentity.subMessage}</p>
            <nav id="external-media" className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 scroll-mt-20 text-sm" aria-label="SNS・外部メディア">
              <span className="font-bold text-slate-700">SNS・外部メディア</span>
              {socialChannels.map((channel) => (
                <a key={channel.name} href={channel.href} target="_blank" rel="noopener noreferrer" className="font-bold text-teal-700 underline decoration-teal-200 underline-offset-4">
                  {channel.name} <span className="text-xs">@{channel.handle}</span>
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-12">
          <SectionHeading title="3つの役割" />
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {[
              ["専門メディア", "ものづくりの仕組みと、分野間の因果関係を読み解きます。"],
              ["体験型教材", "図解、演習、シミュレーションで、判断の感覚を身につけます。"],
              ["キャリアポートフォリオ", "実務課題を構造化し、成果物へ変える進め方を示します。"],
            ].map(([title, description]) => (
              <article key={title} className="border-t-4 border-teal-600 bg-white p-5">
                <h2 className="pixel-heading text-lg font-bold">{title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-12">
            <SectionHeading title="扱う領域" description="経営工学を軸に、担当部門を越えてものづくりを見ます。" />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {themes.map((theme) => (
                <article key={theme.slug} className="rounded-lg border border-slate-200 p-4">
                  <h2 className="font-bold">{theme.title}</h2>
                  <p className="mt-1 text-sm font-semibold text-teal-800">{theme.supportingLabel}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{theme.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-12">
          <SectionHeading title="知識の残し方" />
          <ul className="mt-6 grid gap-3 text-base leading-8 text-slate-700">
            {workingPrinciples.map((item) => <li key={item} className="border-l-4 border-slate-300 pl-4">{item}</li>)}
          </ul>
          <nav aria-label="学びと相談の入口" className="mt-8 flex flex-wrap gap-x-6 gap-y-3 font-bold text-[var(--tm-ink)] underline underline-offset-4">
            <Link href="/#process-board">7領域のワールドマップ</Link>
            <Link href="/roadmaps">資格学習</Link>
            <Link href="/glossary">五十音・英数字の用語索引</Link>
            <Link href="/services">相談できる内容</Link>
            <Link href="/contact">お問い合わせ</Link>
          </nav>
        </section>
      </main>
    </>
  );
}
