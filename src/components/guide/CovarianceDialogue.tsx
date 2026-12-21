import { QuestionJump } from "./Practice";
import lesson from "@/data/dialogue-a03.json";
import DialogueQuestion from "./DialogueQuestion";

export default function CovarianceDialogue() {
  return <>
    <p>{lesson.examTag} ／ {lesson.fieldTag}</p>
    <QuestionJump count={lesson.questions.length} />
    {lesson.questions.map((item, i) => {
      const n = i + 1;
      const figure = lesson.diagrams.find(d => d.usedInQuestions.includes(n));
      return <DialogueQuestion next={n < lesson.questions.length ? `#q${n + 1}` : undefined}
        key={item.title} id={`q${n}`} n={n} item={item}
        figure={figure && n === 5 ? { ...figure, diagramId: figure.diagramId + "-shift" } : figure} />;
    })}
  </>;
}
