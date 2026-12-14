import { HappyPair } from "./LessonMascot";
import { useId, useState } from "react";
import { LessonText } from "./LessonText";
import type { KeywordPlatform } from "@/data/keyword-platform";
import type { TermQuiz } from "@/data/term-hierarchy";
import styles from "./KeywordLesson.module.css";

import { ExperimentShell, Point, type Story } from "./ExperimentShell";

type Simulator = NonNullable<KeywordPlatform["simulator"]>;
const story:Story={frames:[
  {name:"標準条件",value:10,caption:"平均90時間動いて10時間修理すると、使える時間は全体の9割です。"},
  {name:"復旧の遅れ",value:20,caption:"故障間隔が変わらなくても、修理が長引くと使える時間の割合は下がります。"},
  {name:"復旧短縮",value:5,caption:"修理を標準の半分にすると、停止時間が減り、使える時間が増えます。"},
  {name:"標準条件",value:10,caption:"平均90時間動いて10時間修理すると、使える時間は全体の9割です。"}
],conclusion:"MTBFが90時間なら、MTTRを10時間から5時間に縮めると90.00%から94.74%へ。"};
export function AvailabilityExperiment({ simulator }: { simulator: Simulator }) {
  return <><ExperimentShell story={story} read={mttr=>{
    const mtbf=90, ratio=mtbf/(mtbf+mttr), edge=12+296*ratio;
    return {input:"平均修復時間（MTTR）",inputValue:mttr.toFixed(1)+" h",output:"アベイラビリティ",outputValue:(100*ratio).toFixed(2)+"%",
      graph:<svg viewBox="0 0 320 95" role="img" aria-label="稼働・修理の時間割合">
        <text x="12" y="16">稼働と修理の合計＝100%</text>
        <rect x="12" y="31" width="296" height="18" fill="#aa743c"/>
        <rect x="12" y="31" width={296*ratio} height="18" fill="#215c47"/><Point x={edge} y={49}/>
        <rect x="12" y="69" width="9" height="9" fill="#215c47"/><text x="26" y="77">稼働 90 h</text>
        <rect x="153" y="69" width="9" height="9" fill="#aa743c"/><text x="167" y="77">修理 {mttr.toFixed(1)} h</text>
      </svg>};
  }}/><p className={styles.note}>{simulator.note}</p></>;
}

export function LessonQuestion({ quiz, number, lettered = false, success = "正解" }: { quiz: TermQuiz; number: number; lettered?: boolean; success?: string }) {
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
          {correct && <HappyPair />}
          <strong>{correct ? success : "不正解"}</strong>
          {!correct && <p>正解は「{quiz.choices[quiz.answerIndex]}」です。</p>}
          <p><LessonText text={quiz.explanation}/></p>
        </>}
      </div>
    </fieldset>
  );
}
