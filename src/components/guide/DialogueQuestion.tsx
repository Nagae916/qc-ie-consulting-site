import { BoardRow, Conditions, PracticeAnswer, PracticeHint, type Condition } from "./Practice";
import practice from "./Practice.module.css";
import { useState, type ReactNode } from "react";
import LessonFormula from "../keyword/LessonFormula";
import { DialogueBubble } from "./DialogueSheet";
import s from "./DialogueSheet.module.css";

type Props = {
  id: string;
  n: number;
  next: string | undefined;
  item: {
    title: string;
    question: string;
    conditions?: Condition[];
    choices: { label: string; correct: boolean; reply: string }[];
    tips: string[][];
    takeaway: string;
  };
  heading?: "h2" | "h3";
  figure: { diagramId: string; caption: string } | undefined;
  revealFigure?: boolean;
  review?: string | undefined;
  children?: ReactNode;
};

function inline(text: string) {
  // Keep U+2252 in selectable text, but draw it independently of OS font coverage.
  return text.split(/(\$[^$]*\$|≒)/u).map((part, i) => {
    if (part.startsWith("$")) return <LessonFormula key={i} value={part.slice(1, -1)} />;
    if (part !== "≒") return part;
    return <span key={i} className={s.approximately}>
      <span className="sr-only">≒</span>
      <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">
        <path d="M1 6h14M1 10h14" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="4" cy="2.75" r="1.15" />
        <circle cx="12" cy="13.25" r="1.15" />
      </svg>
    </span>;
  });
}

function Speech({text}: {text: string}) {
  const lead = text.match(/^.*?[。！？]/u)?.[0] ?? text;
  return <><strong>{inline(lead)}</strong>{text.length > lead.length && <><br />{inline(text.slice(lead.length))}</>}</>;
}

function BoardTips({ tips }: { tips: string[][] }) {
  return <>{tips.map(([title, text]) => {
    if (!title || !text) throw new Error("Incomplete dialogue tip");
    return <BoardRow key={title}>
      <strong>{inline(title)}</strong>
      {text.split("\n").map(line => line.startsWith("$$") && line.endsWith("$$")
        ? <div key={line} className="katex-display">
            <span className="inline-block min-w-max"><LessonFormula value={line.slice(2, -2)} /></span>
          </div>
        : <p key={line}>{inline(line)}</p>)}
    </BoardRow>;
  })}</>;
}

export default function DialogueQuestion({
  id, n, item, next, heading: Heading = "h2", figure, revealFigure, children, review,
}: Props) {
  const [index, choose] = useState<number>();
  const answer = index === undefined ? undefined : item.choices[index];
  const illustration = figure && <figure>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={`/images/dialogue/${figure.diagramId}.svg`} alt={figure.caption} />
    <figcaption>{figure.caption}</figcaption>
  </figure>;
  const prompt = <DialogueBubble speaker="kyu"><Speech text={item.question} /></DialogueBubble>;
  return <section id={id} className={practice.question}>
    <Heading className={practice.number}><span>問{n}</span>{item.title}</Heading>
    {review ? <PracticeHint>{prompt}</PracticeHint> : prompt}
    <Conditions items={item.conditions} />
    {!revealFigure && illustration}
    <div className={s.options} role="group" aria-label={item.title}>
      {item.choices.map((choice, i) => <button key={choice.label} type="button"
        aria-pressed={index === i} onClick={() => choose(i)}
        data-correct={index === i ? choice.correct : undefined}>
        {inline(choice.label)}
      </button>)}
    </div>
    <div aria-live="polite">
      {answer && <>
        <p className={answer.correct ? s.right : s.retry}>{answer.correct ? "正解" : "もう一度考える"}</p>
        <DialogueBubble speaker="ai"><Speech text={answer.reply} /></DialogueBubble>
        {!review && item.takeaway && <p className={s.takeaway}>{inline(item.takeaway)}</p>}
      </>}
    </div>
    {review && answer && <PracticeAnswer expanded review={review} key={index}
      {...(next ? { next } : {})} takeaway={inline(item.takeaway)}>
      {illustration}
      <BoardTips tips={item.tips} />
    </PracticeAnswer>}
    {!review && answer && revealFigure && illustration}
    {answer && children}
    {!review && item.tips.map(([title, text]) => {
      if (!title || !text) throw new Error(`Incomplete dialogue tip: ${id}`);
      return <details key={title}><summary>{inline(title)}</summary><p>{inline(text)}</p></details>;
    })}
    {!review && answer && next && <a href={next}>次の問題へ</a>}
  </section>;
}
