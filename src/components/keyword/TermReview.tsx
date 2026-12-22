import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { TermQuiz } from "@/data/term-hierarchy";
import { trackNeighborLinkClick, trackNextStepClick, trackQuizComplete } from "@/lib/ga";
import type { TermReviewData } from "@/lib/term-review";
import { QuestQuestion } from "./LessonQuest";
import quest from "./EoqLesson.module.css";
import s from "./TermReview.module.css";

type Props = {
  review: TermReviewData;
  path: string;
  questions?: TermQuiz[];
  children?: ReactNode;
};

export default function TermReview({ review, path, questions, children }: Props) {
  const quizzes = questions ?? review.questions;
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const answered = Object.keys(answers).length;

  function record(index: number, correct: boolean) {
    const next = { ...answers, [index]: correct };
    setAnswers(next);
    if (answered < quizzes.length && Object.keys(next).length === quizzes.length) {
      trackQuizComplete({ page_path: path, question_count: quizzes.length, correct_count: Object.values(next).filter(Boolean).length });
    }
  }

  return <div className={s.review} data-term-review="">
    <section aria-labelledby="chapter-03">
      <h2 id="chapter-03"><span aria-hidden="true">◆</span> QUEST CLEAR チャレンジ</h2>
      <div className={quest.quiz}>
        {quizzes.map((quiz, i) => <QuestQuestion key={quiz.question} quiz={quiz} number={i + 1}
          onAnswer={correct => record(i, correct)} openDefinition={path === "/guides/qc/mtbf"}
          hint={questions ? undefined : <p>正解は「{quiz.choices[quiz.answerIndex]}」です。<br />{quiz.explanation}</p>} />)}
      </div>
    </section>
    <section aria-label="学習進捗">
      <div className={s.position}>
        <strong>現在地：{review.title}</strong>
        <span role="status">理解度チェック {answered} / {quizzes.length} 問回答</span>
      </div>
      <nav className={s.neighbors} aria-label="関連する用語">
        {review.links.map(({ id, title, href, role }, i) => (
          <Link key={id} href={href} prefetch={false} onClick={() => trackNeighborLinkClick({
            page_path: path, term_id: id, link_url: href, position: i + 1, role,
          })}>
            <small>{role}</small>
            <strong>{title} <span aria-hidden="true">→</span></strong>
          </Link>
        ))}
      </nav>
      {children && <details className={s.more}>
        <summary>学習ステップと関連情報</summary>
        {children}
      </details>}
    </section>
    <nav aria-label="次のステップ">
      <Link className={s.next} href={review.next.href} onClick={() => trackNextStepClick({
        page_path: path, link_url: review.next.href,
      })}>
        <small>次のステップ</small>
        <strong>{review.next.title} <span aria-hidden="true">→</span></strong>
      </Link>
    </nav>
  </div>;
}
