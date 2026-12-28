import Link from "next/link";

import stations from "public/images/fields/stations.json";
import { PortfolioHeader, ProfileLinks } from "@/components/site/Portfolio";
import s from "@/components/site/Portfolio.module.css";
import { SiteMeta } from "@/components/site/SiteMeta";
import { siteIdentity, themes } from "@/data/n-ie-lab";
import { siteEntities } from "@/data/site-entities";

const workingPrinciples = [
  "個別手法を並べるだけでなく、品質・納期・在庫・原価・組織の関係を示す",
  "結論だけでなく、制約、根拠、判断過程、適用範囲を残す",
  "解説を、図解、ケース、チェックリスト、計算・演習ツールへ変換する",
  "実務と資格学習を分断せず、相互に理解を深める",
] as const;

export default function AboutPage() {
  return (
    <>
      <SiteMeta title="このラボについて" description={siteIdentity.description} path="/about" jsonLd={siteEntities} />
      <main id="main-content" className={s.page}>
        <PortfolioHeader label="About" title={siteIdentity.name + "について"} />
        <div className={s.intro}>
          <p className={s.message}>{siteIdentity.message}</p>
          <p>{siteIdentity.subMessage}</p>
        </div>
        <section>
          <h2>3つの役割</h2>
          <div className={s.roles}>
            {[
              ["専門メディア", "ものづくりの仕組みと、分野間の因果関係を読み解きます。"],
              ["体験型教材", "図解、演習、シミュレーションで、判断の感覚を身につけます。"],
              ["キャリアポートフォリオ", "実務課題を構造化し、成果物へ変える進め方を示します。"],
            ].map(([title, description]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2>扱う領域</h2>
          <p>経営工学を軸に、担当部門を越えてものづくりを見ます。7つの学習拠点では、仕事に沿って用語や手法を学べます。</p>
          <nav className={s.stations} aria-label="7領域の学習拠点">
            {Object.entries(stations).map(([domain, { number, name }]) => (
              <Link key={domain} href={"/journeys/" + domain}><span>{number}</span>{name}</Link>
            ))}
            <Link href="/#process-board">7領域のワールドマップ</Link>
          </nav>
          <h3>ものづくりを見る4つの視点</h3>
          <dl className={s.perspectives}>
            {themes.map(theme => (
              <div key={theme.slug}>
                <dt>{theme.title}<small>{theme.supportingLabel}</small></dt>
                <dd>{theme.description}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="principles">
          <h2>知識の残し方</h2>
          <ul className={s.principles}>
            {workingPrinciples.map(item => <li key={item}>{item}</li>)}
          </ul>
        </section>
        <section>
          <h2>SNS・外部メディア</h2>
          <ProfileLinks />
        </section>
        <nav aria-label="学びと相談の入口" className={s.actions}>
          <Link href="/#exam-quest">資格学習</Link>
          <Link href="/glossary">五十音・英数字の用語索引</Link>
          <Link href="/services">相談できる内容</Link>
          <Link className={s.button} href="/contact">お問い合わせ</Link>
        </nav>
      </main>
    </>
  );
}
