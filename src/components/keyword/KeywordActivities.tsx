import Image from "next/image";
import { useId, useState } from "react";
import { LessonText } from "./LessonText";
import type { KeywordPlatform } from "@/data/keyword-platform";
import type { TermQuiz } from "@/data/term-hierarchy";
import styles from "./KeywordLesson.module.css";

type Simulator = NonNullable<KeywordPlatform["simulator"]>;

export function AvailabilityExperiment({ simulator }: { simulator: Simulator }) {
  const inputId = useId();
  const [times, setTimes] = useState(() => {
    const initial = { mtbf: 0, mttr: 0 };
    for (const parameter of simulator.parameters) initial[parameter.id] = parameter.initial;
    return initial;
  });
  const total = times.mtbf + times.mttr;
  const percent = total > 0 ? (times.mtbf / total) * 100 : null;
  return (
    <>
      <p>{simulator.guide}</p>
      {simulator.presets.length > 0 && (
        <div role="group" aria-label="試算条件" className={styles.presets}>
          {simulator.presets.map(p => <button key={p.label} type="button"
            aria-pressed={p.mtbf === times.mtbf && p.mttr === times.mttr}
            onClick={() => setTimes({ mtbf: p.mtbf, mttr: p.mttr })}>{p.label}</button>)}
        </div>
      )}
      <div className={styles.instrument}>
        <div>
          {simulator.parameters.map(p => (
            <div key={p.id} className={styles.parameter}>
              <label htmlFor={inputId + p.id}>{p.label}</label>
              <strong>{times[p.id]} <small>{p.unit}</small></strong>
              <input id={inputId + p.id} type="range" min={p.min} max={p.max} step={p.step}
                value={times[p.id]} aria-valuetext={times[p.id] + p.unit}
                onChange={event => {
                  const value = event.currentTarget.valueAsNumber;
                  setTimes(current => ({ ...current, [p.id]: value }));
                }} />
            </div>
          ))}
        </div>
        <div className={styles.result}>
          <span>アベイラビリティ</span>
          <output aria-label="アベイラビリティ" htmlFor={simulator.parameters.map(p => inputId + p.id).join(" ")} aria-live="polite">
            {percent === null ? "算出不可" : <>{percent.toFixed(2)}<small>%</small></>}
          </output>
          <div className={styles.resultBar} aria-hidden="true">
            <i style={{ width: (percent ?? 0) + "%" }} />
          </div>
          <span>{times.mtbf} ÷ ({times.mtbf} + {times.mttr}) × 100</span>
          <p className={styles.downtime}>必要な100時間あたりの停止目安<br />
            <output aria-label="停止目安" htmlFor={simulator.parameters.map(p => inputId + p.id).join(" ")}>
              {total > 0 ? (100 * times.mttr / total).toFixed(2) + " 時間" : "算出不可"}
            </output>
          </p>
        </div>
      </div>
      <p className={styles.note}>{simulator.note}</p>
    </>
  );
}

export function LessonQuestion({ quiz, number, lettered = false }: { quiz: TermQuiz; number: number; lettered?: boolean }) {
  const id = useId();
  const [selected, setSelected] = useState<number | null>(null);
  const correct = selected === quiz.answerIndex;
  return (
    <fieldset className={styles.quiz}>
      <legend><small>問 {number}</small>{quiz.question}</legend>
      <div className={styles.commands}>
      {quiz.choices.map((choice, i) => (
        <label key={choice} className={styles.choice} data-lettered={lettered || undefined}>
          <input name={id} type="radio" checked={selected === i} onChange={() => setSelected(i)} />
          {lettered && <span>{String.fromCharCode(65 + i) + "."}</span>}
          <span>{choice}</span>
        </label>
      ))}
      </div>
      <div role="status" aria-atomic="true" className={styles.feedback} data-result={selected === null ? undefined : correct ? "correct" : "incorrect"}>
        {selected !== null && <>
          {correct && <span aria-hidden="true">{(["ai","kyu"] as const).map(name=><Image key={name} src={`/images/mascots/v4/${name}_happy.png`} alt="" width={32} height={32} style={{display:"inline-block",imageRendering:"pixelated"}}/>)}</span>}
          <strong>{correct ? "正解" : "不正解"}</strong>
          {!correct && <p>正解は「{quiz.choices[quiz.answerIndex]}」です。</p>}
          <p><LessonText text={quiz.explanation}/></p>
        </>}
      </div>
    </fieldset>
  );
}
