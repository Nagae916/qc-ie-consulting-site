import type { TermDetail } from "@/data/term-hierarchy";
import { displayTerm, indexHref } from "@/data/term-hierarchy";
import { KeywordConnections } from "../keyword/KeywordConnections";
import GuideQuiz from "./GuideQuiz";
import { hasProgress, toggleProgress, useGlossaryProgress } from "./glossary-progress";
import styles from "./Glossary.module.css";

export default function GlossaryStudy({term,recordOnly=false,showQuiz=true}:{term:TermDetail;recordOnly?:boolean;showQuiz?:boolean}) {
  const {progress,ready}=useGlossaryProgress();
  const {quiz,related,externalLinks}=term;
  const external=[["noteの詳細解説",externalLinks?.note],["SNSの要点図解",externalLinks?.sns]] as const;
  return <div className={styles.study}>
    {showQuiz && !recordOnly && quiz && <GuideQuiz keyword questions={[{
      level:"basic",question:quiz.question,choices:quiz.choices,answer:quiz.answerIndex,explanation:quiz.explanation,
    }]}/>}
    <section aria-label={displayTerm(term.label)+"の学習記録"}>
      <h2 className={styles.sectionTitle}>学習記録</h2>
      <p className={styles.studyHint}>ログインは不要です。このブラウザに保存され、<a href={indexHref()}>用語索引</a>の進捗バーや復習フィルタに反映されます。</p>
      <div className={styles.actions}>
        <button type="button" disabled={!ready} aria-pressed={hasProgress(progress,term.termId,"understood")} onClick={()=>toggleProgress(term.termId,"understood")}>理解した</button>
        <button type="button" disabled={!ready} aria-pressed={hasProgress(progress,term.termId,"review")} onClick={()=>toggleProgress(term.termId,"review")}>あとで復習</button>
      </div>
    </section>
    {!recordOnly && <KeywordConnections term={term} />}
    {!recordOnly && related.length > 0 && <details><summary>関連用語の解説</summary><ul className={styles.related}>
      {related.map(r => <li key={r.href}><strong>{term.skillTree ? <a href={r.href}>{r.label}</a> : r.label}</strong><p>{r.reason}</p></li>)}
    </ul></details>}
    {external.some(([,href])=>href) && <section aria-labelledby="glossary-external">
      <h2 id="glossary-external" className={styles.sectionTitle}>もう少し深く読む</h2>
      <ul>{external.flatMap(([label,href])=>href?[<li key={label}><a href={href}>{label}</a></li>]:[])}</ul>
    </section>}
  </div>;
}
