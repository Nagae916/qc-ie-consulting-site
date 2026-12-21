import { Conditions, type Condition } from "./Practice";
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
  children?: ReactNode;
};

function inline(text: string) {
  return text.split("$").map((part, i) => i % 2 ? <LessonFormula key={i} value={part} /> : part);
}

function Speech({text}: {text: string}) {
  const lead = text.match(/^.*?[。！？]/u)?.[0] ?? text;
  return <><strong>{inline(lead)}</strong>{text.length > lead.length && <><br />{inline(text.slice(lead.length))}</>}</>;
}

export default function DialogueQuestion({
  id, n, item, next, heading: Heading = "h2", figure, revealFigure, children,
}: Props) {
  const [index, choose] = useState<number>();
  const answer = index === undefined ? undefined : item.choices[index];
  const illustration = figure && <figure>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={`/images/dialogue/${figure.diagramId}.svg`} alt={figure.caption} />
    <figcaption>{figure.caption}</figcaption>
  </figure>;
  return <section id={id} className={practice.question}>
    <Heading className={practice.number}><span>問{n}</span>{item.title}</Heading>
    <DialogueBubble speaker="kyu"><Speech text={item.question} /></DialogueBubble>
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
        {item.takeaway && <p className={s.takeaway}>{inline(item.takeaway)}</p>}
      </>}
    </div>
    {answer && revealFigure && illustration}
    {answer && children}
    {item.tips.map(([title, text]) => {
      if (!title || !text) throw new Error(`Incomplete dialogue tip: ${id}`);
      return <details key={title}><summary>{inline(title)}</summary><p>{inline(text)}</p></details>;
    })}
    {answer && next && <a href={next}>次の問題へ</a>}
  </section>;
}
