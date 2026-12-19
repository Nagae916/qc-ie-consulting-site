import Link from "next/link";
import type { ReactNode } from "react";
import { AtlasCorners } from "@/components/site/AtlasCorners";
import s from "./EditorialLearning.module.css";

const chapters = [
  { id: "review-question", number: "01", title: "設問分解" },
  { id: "review-causality", number: "02", title: "本番の思考プロセス・骨子" },
  { id: "review-answer", number: "03", title: "復元論文全文" },
  { id: "review-learn", number: "04", title: "合格答案の自己レビュー" },
  { id: "review-keywords", number: "05", title: "関連キーワード" },
] as const;

export function LearningArticleHeader({ title, result }: { title: string; result?: string | null }) {
  const divider = title.indexOf("｜");
  return (
    <header className={s.hero}>
      <AtlasCorners kind="plate" />
      <p>{divider >= 0 && title.slice(0, divider)}{result && <strong>{result}</strong>}</p>
      <h1>{title.slice(divider + 1)}</h1>
    </header>
  );
}

type Diagram = "4M" | { caption: string; nodes: { label: string; items: string[] }[] };

function CauseDiagram({ diagram }: { diagram: Diagram }) {
  if (diagram === "4M") return (
    <figure className={s.diagram}>
      <figcaption>飲食店の顧客満足度を4Mで考える</figcaption>
      <svg viewBox="0 0 440 242" role="img" aria-label="顧客満足度低下の要因候補。ヒトは教育不足、モノは機器の効率低下、原材料は鮮度の差、方法は調理のばらつき。">
        <path d="M12 121H320" stroke="#1C3B2B" strokeWidth="4" />
        <path d="M312 114L325 121 312 128Z" fill="#1C3B2B" />
        <rect x="326" y="84" width="110" height="74" rx="4" fill="#1C3B2B" stroke="#E2C15A" strokeWidth="2" />
        <g fill="#F2E8CF" textAnchor="middle" fontSize="17" fontWeight="700">
          <text x="381" y="115">顧客満足度</text>
          <text x="381" y="140" fill="#E2C15A">低下</text>
        </g>
        {[
          ["ヒト", "教育不足"], ["モノ", "機器の効率低下"],
          ["原材料", "鮮度の差"], ["方法", "調理のばらつき"],
        ].map(([label, cause], index) => {
          const x = 78 + (index % 2) * 154;
          const side = index < 2 ? -1 : 1;
          return (
            <g key={label} transform={`translate(${x} 121)`} textAnchor="middle">
              <path d={`M0 ${side * 57}L40 0M-16 ${side * 30}H19`} fill="none" stroke="#6C5640" strokeWidth="2.5" />
              <circle cx="40" r="5" fill="#E2C15A" stroke="#6C5640" />
              <text y={side * 91 - 5} fontSize="20" fontWeight="700" fill="#1C3B2B">{label}</text>
              <text y={side * 91 + 18} fontSize="17" fill="#6C5640">{cause}</text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
  return (
    <figure className={s.diagram}>
      <figcaption>{diagram.caption}</figcaption>
      <ol className={s.flow}>
        {diagram.nodes.map(node => (
          <li key={node.label}>
            <strong>{node.label}</strong>
            <ul>{node.items.map(item => <li key={item}>{item}</li>)}</ul>
          </li>
        ))}
      </ol>
    </figure>
  );
}

type ReviewProps = {
  competencies: string;
  conditions: string[];
  questionUrl: string;
  keywords: { label: string; href?: string }[];
  diagram: Diagram;
  outline: string[];
  correction?: string;
  strengths: string;
  improvements: string;
  children: ReactNode;
};

export function ReviewSteps({
  conditions, competencies, questionUrl, keywords, diagram, outline,
  correction, strengths, improvements, children,
}: ReviewProps) {
  const list = (
    <ol>
      {chapters.map(item => (
        <li key={item.id}>
          <a href={"#" + item.id}><span>{item.number}</span>{item.title}</a>
        </li>
      ))}
    </ol>
  );
  const content: Record<typeof chapters[number]["id"], ReactNode> = {
    "review-question": <>
      <p className={s.keywordLabel}>示すコンピテンシー：{competencies}</p>
      <ol className={s.outline}>
        {conditions.map(text => (
          <li key={text}><strong>{text.slice(0, 3)}</strong><span>{text.slice(3)}</span></li>
        ))}
      </ol>
      <a className={s.question} href={questionUrl} target="_blank" rel="noopener noreferrer">日本技術士会の公式問題を読む（PDF）</a>
    </>,
    "review-causality": <>
      <div id="review-rewrite" className={s.reasoning}>
        {outline.map(text => <p key={text}>{text}</p>)}
      </div>
      <CauseDiagram diagram={diagram} />
    </>,
    "review-answer": <div className={s.answer}>
      <p className={s.note}>試験後に記憶をもとに復元したもので、当日の記述を逐語的に再現したものではありません。{correction}</p>
      <div data-answer="reconstructed">{children}</div>
    </div>,
    "review-learn": <div className={s.reflection}>
      <h3>機能していた点</h3>
      <p>{strengths}</p>
      <h3>さらに磨ける視点</h3>
      <p>{improvements}</p>
    </div>,
    "review-keywords": <ul className={s.keywords}>
      {keywords.map(word => (
        <li key={word.label}>
          {word.href ? <Link href={word.href}>{word.label}</Link> : <span>{word.label}</span>}
        </li>
      ))}
    </ul>,
  };
  return (
    <>
      <p className={s.pass}>令和8年度 技術士第二次試験（経営工学部門）筆記合格時の復元答案</p>
      <div className={s.layout}>
        <nav className={s.contents} aria-label="ページ内目次">
          <div className={s.sidebar}><p>目次</p>{list}</div>
          <details className={s.mobile}>
            <summary>目次（各章へ移動）</summary>
            {list}
          </details>
        </nav>
        <article>
          {chapters.map(({ id, number, title }) => (
            <section key={id} id={id} className={s.chapter} tabIndex={-1}>
              <h2><span>{number}</span>{title}</h2>
              {content[id]}
            </section>
          ))}
        </article>
      </div>
    </>
  );
}
