import Link from "next/link";
import type { ReactNode } from "react";
import { AtlasCorners } from "@/components/site/AtlasCorners";
import s from "./EditorialLearning.module.css";

type AnswerSectionItem = {
  heading: string;
  paragraphs: string[];
};

type AnswerSection = {
  heading: string;
  intro?: string;
  items?: AnswerSectionItem[];
  paragraphs?: string[];
};

const chapters = [
  { id: "review-question", number: "01", title: "条件・制約の理解" },
  { id: "review-causality", number: "02", title: "キーワード展開と因果関係図" },
  { id: "review-rewrite", number: "03", title: "解答の骨子" },
  { id: "review-answer", number: "04", title: "本番復元答案" },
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

type Detail = { label: string; items: string[] };
type Diagram = { caption: string; nodes: Detail[]; effect?: string };

function CauseDiagram({ caption, nodes, effect }: Diagram) {
  return (
    <figure className={s.diagram}>
      <figcaption>{caption}</figcaption>
      {effect ? (
        <div className={s.fishbone}>
          <ul>
            {nodes.map(node => (
              <li key={node.label}>
                <div><strong>{node.label}</strong>{node.items.join(" ")}</div>
              </li>
            ))}
          </ul>
          <strong className={s.effect}><span>特性（結果）</span>{effect}</strong>
        </div>
      ) : (
        <ol className={s.flow}>
          {nodes.map(node => (
            <li key={node.label}>
              <strong>{node.label}</strong>
              <ul>{node.items.map(item => <li key={item}>{item}</li>)}</ul>
            </li>
          ))}
        </ol>
      )}
    </figure>
  );
}

type ReviewProps = {
  conditions: string[];
  questionUrl: string;
  keywords: { label: string; href?: string }[];
  diagram: Diagram;
  outline: string[];
  reflectionTitle: string;
  reflection: string;
  children: ReactNode;
};

export function ReviewSteps({ conditions, questionUrl, keywords, diagram, outline, reflectionTitle, reflection, children }: ReviewProps) {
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
      {conditions.map(text => {
        const split = text.indexOf("：") + 1;
        return <p className={s.condition} key={text}><strong>{text.slice(0, split)}</strong>{text.slice(split)}</p>;
      })}
      <a className={s.question} href={questionUrl}>令和8年度の公式問題を確認する</a>
    </>,
    "review-causality": <>
      <p className={s.keywordLabel}>使用キーワード</p>
      <ul className={s.keywords} aria-label="使用キーワード">
        {keywords.map(word => (
          <li key={word.label}>
            {word.href ? <Link href={word.href}>{word.label}</Link> : <span>{word.label}</span>}
          </li>
        ))}
      </ul>
      <CauseDiagram {...diagram} />
    </>,
    "review-rewrite": <ol className={s.outline}>
      {outline.map(item => {
        const split = item.indexOf("）") + 1;
        return <li key={item}><strong>{item.slice(0, split)}</strong><span>{item.slice(split)}</span></li>;
      })}
    </ol>,
    "review-answer": <>
      {children}
      <aside id="review-learn" className={s.reflection}>
        <h3>{reflectionTitle}</h3>
        <p>{reflection}</p>
      </aside>
    </>,
  };
  return (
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
  );
}

export function AnswerBlock({ title, note, children }: {
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <section className={s.answer} data-answer="reconstructed" aria-label={title}>
      <p className={s.note}>{note}</p>
      <div>{children}</div>
    </section>
  );
}

export function AnswerSections({ sections }: { sections: AnswerSection[] }) {
  return (
    <div className="space-y-7">
      {sections.map((section) => (
        <section key={section.heading}>
          <h3>{section.heading}</h3>
          {section.intro ? <p className="mt-3">{section.intro}</p> : null}
          {section.items?.length ? (
            <div className="mt-4 space-y-4">
              {section.items.map((item) => (
                <div key={item.heading}>
                  <p className="font-bold">{item.heading}</p>
                  {item.paragraphs.map((paragraph, index) => (
                    <p key={`${item.heading}-${index}`} className={index === 0 ? "mt-1" : "mt-2"}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          ) : null}
          {section.paragraphs?.length ? (
            <div className="mt-3 space-y-3">
              {section.paragraphs.map((paragraph, index) => (
                <p key={`${section.heading}-${index}`}>{paragraph}</p>
              ))}
            </div>
          ) : null}
        </section>
      ))}
    </div>
  );
}
