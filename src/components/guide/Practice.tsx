import { useEffect, useState, type ReactNode } from "react";
import s from "./Practice.module.css";

export function QuestionJump({ count, prefix = "q", current, onJump }: {
  count: number;
  prefix?: string;
  current?: number;
  onJump?: (index: number) => void;
}) {
  const [hash, setHash] = useState("");
  useEffect(() => {
    const update = () => setHash(location.hash);
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  if (count < 2) return null;
  return <nav className={s.jump} aria-label="各問へ">
    {Array.from({ length: count }, (_, i) => {
      const href = "#" + prefix + (i + 1);
      const active = current === undefined ? hash === href : current === i;
      return onJump
        ? <button type="button" key={href} aria-current={active ? "step" : undefined}
            onClick={() => onJump(i)}>Q{i + 1}</button>
        : <a key={href} href={href} aria-current={active ? "location" : undefined}>Q{i + 1}</a>;
    })}
  </nav>;
}

export type Condition = { label: ReactNode; value: ReactNode };

export function Conditions({ items }: { items?: Condition[] | undefined }) {
  if (!items?.length) return null;
  return <dl aria-label="与えられた条件" className={s.conditions}>
    {items.map(({ label, value }, i) => (
      <div key={i}><dt>{label}</dt><dd>{value}</dd></div>
    ))}
  </dl>;
}

export function PracticeHint({ children }: { children?: ReactNode }) {
  if (!children) return null;
  return <div className={s.hint}><strong>STEP 1　判断軸</strong>{children}</div>;
}

export function BoardRow({ children, note }: { children: ReactNode; note?: ReactNode }) {
  return <div className={s.row}>
    <div>{children}</div>{note && <span>{note}</span>}
  </div>;
}

export function PracticeAnswer({ children, takeaway, review, next, expanded }: {
  children: ReactNode;
  takeaway?: ReactNode;
  review?: string | undefined;
  next?: string;
  expanded?: boolean;
}) {
  return <details className={s.solution} open={expanded}>
    <summary>STEP 2　解答・解説</summary>
    {children}
    {takeaway && <p className={s.rule}>{takeaway}</p>}
    {(review || next) && <nav aria-label="復習">
      {review && <a href={review}>関連ガイドで復習</a>}
      {next && <a href={next}>次の問題へ</a>}
    </nav>}
  </details>;
}

type Question = {
  question: string;
  choices: string[];
  answerIndex: number;
  explanation: string;
  approach?: string;
  skill?: string;
  relatedGuide?: string;
  conditions?: Condition[];
  takeaway?: string | undefined;
  choiceReviews?: { label: string; judgment: string; reason: string }[];
};

export function TrainerQuestion({ item, number, selected, onAnswer, onNext, children }: {
  item: Question;
  number: number;
  selected: number | null;
  onAnswer: (choice: number) => void;
  onNext: () => void;
  children?: ReactNode;
}) {
  const selfCheck = item.choices.length === 5 || !item.choices.length;
  const answered = selected !== null;
  const label = (index: number) => String.fromCharCode(65 + index);
  return <div className={s.question}>
    {children}
    <h3 className={s.number}><span>Q{number}</span>{item.question}</h3>
    <Conditions items={item.conditions} />
    {item.choices.length > 0 && <ol className={s.choices}>
      {item.choices.map((choice, i) => (
        <li key={i} data-answer={i === item.answerIndex || undefined}>
          {selfCheck ? <span>{label(i)}　{choice}</span> :
            <button type="button" disabled={answered} aria-pressed={i === selected}
              onClick={() => onAnswer(i)}>{label(i)}　{choice}</button>}
        </li>
      ))}
    </ol>}
    <PracticeHint>{item.approach || item.skill}</PracticeHint>
    {!selfCheck && answered && <p role="status">{selected === item.answerIndex ? "正解" : "不正解"}</p>}
    {(selfCheck || answered) && <PracticeAnswer expanded={answered} review={item.relatedGuide} takeaway={item.takeaway}>
      {item.choices.length > 0 && <strong>正解は {label(item.answerIndex)} です。</strong>}
      <p>{item.explanation}</p>
      {item.choiceReviews?.length ? <h4>選択肢判定</h4> : null}
      {item.choiceReviews?.map(review =>
        <BoardRow key={review.label} note={review.label + "　" + review.judgment}>{review.reason}</BoardRow>
      )}
    </PracticeAnswer>}
    <button type="button" className={s.next} onClick={onNext}>次の問題へ</button>
  </div>;
}

export function PracticeProblem({ id, title, children, conditions }: {
  id: string;
  title: string;
  children: ReactNode;
  conditions?: Condition[];
}) {
  return <article className={s.question} id={id}>
    <h3 className={s.number}><span>{id.toUpperCase()}</span>{title}</h3>
    <Conditions items={conditions} />
    {children}
  </article>;
}
