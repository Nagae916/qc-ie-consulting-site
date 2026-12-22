import { QuestionJump } from "./Practice";
import type { ComponentProps } from "react";
import DialogueQuestion from "./DialogueQuestion";

type Lesson = {
  id: string;
  fieldTag: string;
  linkedExams: string[];
  questions: ComponentProps<typeof DialogueQuestion>["item"][];
  diagrams: { diagramId: string; caption: string; usedInQuestions: number[] }[];
};

// JSON escape sequences in the supplied replies can consume a TeX command's first letter.
function restoreMath(text: string) {
  return text.replaceAll("\times", "\\times").replaceAll("\bar{y}", "\\bar{y}")
    .replaceAll("\text{", "\\text{").replaceAll("\u0007pprox", "\\approx");
}

export default function DialogueLesson({ id, modules, reviews }: {
  id: string;
  modules: Lesson[];
  reviews?: string[];
}) {
  const lesson = modules.find(module => module.id === id);
  if (!lesson) throw new Error(`Unknown dialogue: ${id}`);
  if (reviews && reviews.length !== lesson.questions.length) throw new Error(`Missing review: ${id}`);
  return <>
    <p>{lesson.fieldTag} ／ {lesson.linkedExams.join("・")}</p>
    <QuestionJump count={lesson.questions.length} />
    {lesson.questions.map((item, i) => {
      const n = i + 1;
      const choices = item.choices.map(c => ({ ...c, reply: restoreMath(c.reply) }));
      return <DialogueQuestion next={n < lesson.questions.length ? `#q${n + 1}` : undefined}
        key={item.title} n={n} id={`q${n}`} item={{...item, choices}} review={reviews?.[i]}
        figure={lesson.diagrams.find(d => d.usedInQuestions.includes(n))} revealFigure />;
    })}
  </>;
}
