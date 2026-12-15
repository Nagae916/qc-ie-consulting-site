import Link from "next/link";

import { SiteMeta } from "@/components/site/SiteMeta";
import { PortfolioHeader, ProfileLinks } from "@/components/site/Portfolio";
import s from "@/components/site/Portfolio.module.css";

const preparation = [
  "現在困っていることと、期待する状態",
  "対象となる業務、製品、工程の範囲",
  "既に分かっている制約と期限",
  "必要な成果物のイメージ",
  "公開できない情報の範囲",
] as const;

export default function ContactPage() {
  return (
    <>
      <SiteMeta
        title="お問い合わせ"
        description="当ラボへの相談内容を整理し、公開プロフィールから連絡方法を確認するための案内です。"
        path="/contact"
      />
      <main id="main-content" className={s.page}>
        <PortfolioHeader label="Contact" title="お問い合わせ" />
        <div className={s.intro}>
          <p>相談内容と必要な成果物を確認したうえで、対応可能な範囲を判断します。</p>
          <p><strong>企業名、製品名、実数値などの機密情報は、公開SNSへ記載しないでください。</strong></p>
        </div>
        <div className={s.contact}>
          <section>
            <h2>最初に整理すること</h2>
            <ol>
              {preparation.map(item => <li key={item}>{item}</li>)}
            </ol>
            <Link href="/services" className={s.button}>相談できる内容を確認する</Link>
          </section>
          <aside>
            <h2>公開プロフィール</h2>
            <p>現在の連絡方法や最新の活動は、公開プロフィールから確認してください。</p>
            <ProfileLinks />
          </aside>
        </div>
      </main>
    </>
  );
}
