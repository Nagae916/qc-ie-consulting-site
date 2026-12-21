import { useState } from "react";
import lesson from "@/data/dialogue-a03.json";
import { DialogueBubble } from "./DialogueSheet";
import s from "./DialogueSheet.module.css";

function Speech({text}: {text: string}) {
  const lead = text.match(/^.*?[。！？]/u)?.[0] ?? text;
  return <><strong>{lead}</strong>{text.length > lead.length && <><br />{text.slice(lead.length)}</>}</>;
}

function Question({item, n}: {item: typeof lesson.questions[number]; n: number}) {
  const [index, choose] = useState<number>();
  const answer = index === undefined ? undefined : item.choices[index];
  const figure = lesson.diagrams.find(d => d.usedInQuestions.includes(n));
  return <section id={`q${n}`}>
    <h2>問{n}　{item.title}</h2>
    <DialogueBubble speaker="kyu"><Speech text={item.question} /></DialogueBubble>
    {figure && <figure>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/dialogue/${figure.diagramId}${n === 5 ? "-shift" : ""}.svg`} alt={figure.caption} />
      <figcaption>{figure.caption}</figcaption>
    </figure>}
    <div className={s.options} role="group" aria-label={item.title}>
      {item.choices.map((choice, i) => <button key={choice.label} type="button"
        aria-pressed={index === i} onClick={() => choose(i)}
        data-correct={index === i ? choice.correct : undefined}>
        {choice.label}
      </button>)}
    </div>
    <div aria-live="polite">
      {answer && <>
        <p className={answer.correct ? s.right : s.retry}>{answer.correct ? "正解" : "もう一度考える"}</p>
        <DialogueBubble speaker="ai"><Speech text={answer.reply} /></DialogueBubble>
        <p className={s.takeaway}>{item.takeaway}</p>
      </>}
    </div>
    {item.tips.map(([title, text]) => <details key={title}><summary>{title}</summary><p>{text}</p></details>)}
  </section>;
}

export default function CovarianceDialogue() {
  return <>
    <p>{lesson.examTag} ／ {lesson.fieldTag}</p>
    <nav aria-label="各問へ">{lesson.questions.map((item, i) =>
      <a key={item.title} href={`#q${i + 1}`} title={item.title}>問{i + 1}</a>)}</nav>
    {lesson.questions.map((item, i) => <Question key={item.title} n={i + 1} item={item} />)}
  </>;
}
