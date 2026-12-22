import { useId, useState, type ReactNode } from "react";
import Link from "next/link";
import type { KeywordPlatform } from "@/data/keyword-platform";
import { journeyPosition, questPath, type JourneyMini } from "@/data/keyword-journey";
import { LessonMascot } from "./LessonMascot";
import { LessonText } from "./LessonText";
import styles from "./KeywordLesson.module.css";
import s from "./EoqLesson.module.css";

export function PointSummary({ children }: { children: ReactNode }) {
  return <div className={styles.checklist}>
    <h4>ここがポイント！</h4>
    <LessonMascot name="ai" expression="pointing" size={96} />
    {children}
  </div>;
}

export function DefinitionFormula({ lesson, children, bcp, numbered }: { lesson: KeywordPlatform; children?: ReactNode; bcp?: boolean; numbered?: boolean }) {
  return <details id="definition-formula" className={s.formula}>
    <summary>定義・公式を確認する</summary>
    <div>
      <p id={numbered ? "2-定義原理" : undefined}><LessonText text={lesson.formalDefinition} /></p>
      {bcp && <strong>押さえる3要素</strong>}
      {lesson.definitionComparisons && <dl className={styles.definitionComparisons} id={numbered ? "3-特徴3つ" : undefined}>
        {lesson.definitionComparisons.map(([term, meaning]) =>
          <div key={term}><dt>{term}</dt><dd><LessonText text={meaning} /></dd></div>)}
      </dl>}
      {children}
      {lesson.definitionSource && <small>{lesson.inventory?.kind === "eoq" && "出典："}{lesson.definitionSource}</small>}
    </div>
  </details>;
}

export function DefinitionLink({ children }: { children: ReactNode }) {
  return <a href="#definition-formula" onClick={() => {
    document.getElementById("definition-formula")?.setAttribute("open", "");
  }}>{children}</a>;
}

export function QuestQuestion({ quiz, number, hint, openDefinition, onAnswer }: {
  quiz: KeywordPlatform["quizzes"][number]; number: number; hint?: ReactNode; openDefinition?: boolean;
  onAnswer?: (correct: boolean) => void;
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
          <input type="radio" name={name} checked={selected === index} onChange={() => {
            select(index);
            onAnswer?.(index === quiz.answerIndex);
            if (openDefinition && index !== quiz.answerIndex) {
              document.getElementById("definition-formula")?.setAttribute("open", "");
            }
          }} />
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
          {hint ?? <div>
            {quiz.choiceFeedback?.[selected]
              ? <p>{quiz.choiceFeedback[selected]}</p>
              : <p>正解は「{quiz.choices[quiz.answerIndex]}」です。<br /><LessonText text={quiz.explanation} /></p>}
            <DefinitionLink>定義・公式を確認する</DefinitionLink>
          </div>}
        </div>}
      </div>}
    </div>
  </fieldset>;
}

// One shared trunk per gap. Equal-height rows put each branch at a half-step.
function TreeJoint({ left, right }: { left: number; right: number }) {
  const ends = (count: number) =>
    Array.from({ length: count }, (_, i) => ((i + .5) * 100 / count) + "%");
  const inset = 50 / Math.max(left, right);
  return <svg className={s.joint} aria-hidden="true" focusable="false">
    <line x1="50%" x2="50%" y1={inset + "%"} y2={(100 - inset) + "%"} />
    {ends(left).map(y => <line key={"l" + y} x1="0" x2="50%" y1={y} y2={y} />)}
    {ends(right).map(y => <line key={"r" + y} x1="50%" x2="100%" y1={y} y2={y} />)}
  </svg>;
}

export function QuestTree({ lesson, currentHref }: { lesson: KeywordPlatform; currentHref: string }) {
  const groups = lesson.atlas ?? [];
  const explicit = groups.some(group => group.nodes.some(node => node.href === currentHref));
  const levels = explicit ? groups : [
    ...groups.filter(g => g.label === "前提").map(g => ({ ...g, label: "前提・基礎" })),
    ...groups.filter(g => g.label === "対比・関連").map(g => ({ ...g, label: "あわせて覚える" })),
    { label: "応用・統合", nodes: [{ href: currentHref, label: lesson.term }] },
    ...groups.filter(g => g.label !== "前提" && g.label !== "対比・関連"),
  ];
  return <nav aria-label="用語のつながり">
    <ol className={s.tree} data-columns={levels.length}>
      {levels.map(({ label, nodes }, i) => (
        <li key={label}>
          <h3>{label}</h3>
          {i > 0 && <TreeJoint left={levels[i - 1]!.nodes.length} right={nodes.length} />}
          <ul>
            {nodes.map(node => node.href === currentHref ? (
              <li key={node.href} aria-current="page">
                <strong className={s.current}><small>現在地</small>{node.label}</strong>
              </li>
            ) : (
              <li key={node.href ?? node.label}>
                {node.href?.startsWith(currentHref + "#") ? <a href={node.href}>{node.label}</a>
                  : node.href ? <Link href={node.href} prefetch={false}>{node.label}</Link>
                  : <span className={s.pending}>{node.label}</span>}
              </li>
            ))}
          </ul>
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
