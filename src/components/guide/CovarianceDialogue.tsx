import lesson from "@/data/dialogue-a03.json";
import DialogueQuestion from "./DialogueQuestion";

export default function CovarianceDialogue() {
  return <>
    <p>{lesson.examTag} ／ {lesson.fieldTag}</p>
    <nav aria-label="各問へ">{lesson.questions.map((item, i) =>
      <a key={item.title} href={`#q${i + 1}`} title={item.title}>問{i + 1}</a>)}</nav>
    {lesson.questions.map((item, i) => {
      const n = i + 1;
      const figure = lesson.diagrams.find(d => d.usedInQuestions.includes(n));
      return <DialogueQuestion key={item.title} id={`q${n}`} n={n} item={item}
        figure={figure && n === 5 ? { ...figure, diagramId: figure.diagramId + "-shift" } : figure} />;
    })}
  </>;
}
