import Link from "next/link";
import type { ReactNode } from "react";
import { AtlasCorners } from "@/components/site/AtlasCorners";
import s from "./EditorialLearning.module.css";

type ArticleFact = {
  label: string;
  value: string;
};

type ContentsItem = {
  number: string;
  label: string;
  id: string;
};

type NextLink = {
  label: string;
  text: string;
  href: string;
};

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

type RelatedReadingLink = {
  title: string;
  description: string;
  href: string;
};

export function LearningArticleHeader({
  eyebrow,
  title,
  lead,
  facts,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  facts: ArticleFact[];
}) {
  return (
    <header>
      <div className={s.hero}>
        <AtlasCorners kind="plate" />
        <p>{eyebrow}<strong>トータルA判定</strong></p>
        <h1>{title}</h1>
      </div>
      <p className={s.lead}>{lead}</p>
      <dl className={s.facts}>
        {facts.map(fact => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

export function ArticleContents({ items, children }: { items: ContentsItem[]; children: ReactNode }) {
  const list = (
    <ol>
      {items.map(item => (
        <li key={item.id}>
          <a href={"#" + item.id}><span>{item.number}</span>{item.label}</a>
        </li>
      ))}
    </ol>
  );
  return (
    <div className={s.layout}>
      <nav className={s.contents} aria-label="ページ内目次">
        <div className={s.sidebar}><p>目次</p>{list}</div>
        <details className={s.mobile}>
          <summary>目次（各章へ移動）</summary>
          {list}
        </details>
      </nav>
      <article>{children}</article>
    </div>
  );
}

export function LearningChapter({
  id,
  number,
  title,
  focus,
  children,
}: {
  id: string;
  number: string;
  title: string;
  focus?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={s.chapter} tabIndex={-1}>
      <header>
        <div><span>{number}</span><h2>{title}</h2></div>
        {focus && <p><strong>この章で見ること：</strong>{focus}</p>}
      </header>
      {children}
    </section>
  );
}

export function AnswerBlock({
  variant,
  title,
  subtitle,
  heading,
  note,
  children,
}: {
  variant: "reconstructed" | "reference";
  title: string;
  subtitle?: string;
  heading?: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <section className={s.answer} data-answer={variant} aria-label={title}>
      <p className={s.label}>{title}{subtitle && <span>{subtitle}</span>}</p>
      {heading && <h3>{heading}</h3>}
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

export function RelatedReadingList({ links }: { links: RelatedReadingLink[] }) {
  return (
    <div className={s.reading}>
      {links.map(item => (
        <Link key={item.href} href={item.href}>
          <strong>{item.title}</strong>
          <span>{item.description}</span>
          <small>関連読書として開く →</small>
        </Link>
      ))}
    </div>
  );
}

export function LearningNextLinks({ links }: { links: NextLink[] }) {
  return (
    <nav aria-label="次に進む" className={s.next}>
      {links.map(item => (
        <Link key={item.href} href={item.href}>
          <small>{item.label}</small>
          <span>{item.text}</span>
        </Link>
      ))}
    </nav>
  );
}
