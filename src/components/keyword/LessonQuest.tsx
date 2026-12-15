import { useId, useState, type ReactNode } from "react";
import Link from "next/link";
import type { DomainId } from "@/data/keywords-summary";
import type { KeywordPlatform } from "@/data/keyword-platform";
import { journeyPosition, questPath, type JourneyMini } from "@/data/keyword-journey";
import { DomainBadges } from "./DomainBadges";
import { LessonMascot } from "./LessonMascot";
import { LessonText } from "./LessonText";
import s from "./EoqLesson.module.css";

export type QuestDomains = Record<string, { domainId: DomainId; secondaryDomains: DomainId[] }>;

export function QuestQuestion({ quiz, number, hint }: {
  quiz: KeywordPlatform["quizzes"][number]; number: number; hint?: ReactNode;
}) {
  const name = useId();
  const [selected, select] = useState<number | null>(null);
  const correct = selected === quiz.answerIndex;
  const outcome = selected === null ? undefined : correct ? "correct" : "incorrect";
  return <fieldset data-outcome={outcome}>
    <legend><span>Q{number}</span>{quiz.question}</legend>
    <div className={s.commands}>
      {quiz.choices.map((choice, index) => (
        <label key={choice}>
          <input type="radio" name={name} checked={selected === index} onChange={() => select(index)} />
          <span>{String.fromCharCode(65 + index)}.</span>{choice}
        </label>
      ))}
    </div>
    <div role="status" aria-atomic="true">
      {selected !== null && <div key={selected} className={s.feedback} data-result={outcome}>
        <strong>{correct ? "✦ QUEST CLEAR ✦" : "✦ もう一歩！ヒント ✦"}</strong>
        {correct ? <div>
          <LessonMascot name="kyu" expression="happy" size={52} />
          <p><LessonText text={quiz.explanation} /></p>
          <LessonMascot name="ai" expression="happy" size={52} />
        </div> : <div>
          <LessonMascot name="kyu" expression="worry" size={52} />
          {quiz.choiceFeedback?.[selected]
            ? <p>{quiz.choiceFeedback[selected]}</p>
            : hint ?? <p>正解は「{quiz.choices[quiz.answerIndex]}」です。<br /><LessonText text={quiz.explanation} /></p>}
        </div>}
      </div>}
    </div>
  </fieldset>;
}

export function QuestTree({ lesson, questDomains, currentHref }: {
  lesson: KeywordPlatform; questDomains: QuestDomains; currentHref: string;
}) {
  const groups = lesson.atlas ?? [];
  // An explicit learning flow can put the current term alongside its peers.
  const flow = groups.some(group => group.nodes.some(node => node.href === currentHref));
  const levels = flow ? groups : [
    ...groups.filter(group => group.label === "前提"),
    { label: "現在地", nodes: null },
    ...groups.filter(group => group.label !== "前提"),
  ];
  return <nav aria-label="用語のつながり">
    <ol className={s.tree} data-columns={levels.length} data-flow={flow || undefined}>
      {levels.map(({ label, nodes }) => (
        <li key={label}>
          <h3>{label === "対比・関連" ? "関連・対比" : label}</h3>
          {nodes ? <ul>
            {nodes.map(node => node.href === currentHref ? (
              <li key={node.href} aria-current="page">
                <strong className={s.current}><small>現在地</small>{node.label}</strong>
              </li>
            ) : (
              <li key={node.href ?? node.label}>
                {node.href ? <>
                  <Link href={node.href} prefetch={false}>{node.label}</Link>
                  <DomainBadges {...questDomains[node.href]!} />
                </> : <span className={s.pending}>{node.label}</span>}
              </li>
            ))}
          </ul> : <strong aria-current="page" className={s.current}>{lesson.term}</strong>}
        </li>
      ))}
    </ol>
  </nav>;
}

export function JourneyNav({ journey }: { journey: JourneyMini }) {
  const { steps, current, coreCount, mode } = journey;
  const previous = steps[current - 1];
  const next = current + 1 < coreCount ? steps[current + 1] : undefined;
  return <nav className={s.journey} aria-label="学習ステップの前後移動">
    <Link className={s.map} href={questPath(journey) + "?step=" + (current + 1)}>
      {journey.title}<wbr />（{journeyPosition(current, coreCount, mode).hud}）
    </Link>
    {previous?.href && <Link className={s.prev} href={previous.href} title={previous.label}>← 前のステップへ</Link>}
    {next?.href && <Link className={s.next} href={next.href} title={next.label}>次のステップへ →</Link>}
  </nav>;
}
