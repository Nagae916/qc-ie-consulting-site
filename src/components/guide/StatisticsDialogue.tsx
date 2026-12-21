import data from "@/data/dialogue-batch2-stats.json";
import DialogueQuestion from "./DialogueQuestion";

// The supplied JSON decodes the first letters of two TeX commands as control characters.
function restoreMath(text: string) {
  return text.replaceAll("\times", "\\times").replaceAll("\bar{y}", "\\bar{y}");
}

export default function StatisticsDialogue({ id }: { id: string }) {
  const lesson = data.modules.find(module => module.id === id);
  if (!lesson) throw new Error(`Unknown statistics dialogue: ${id}`);
  return <>
    <p>{lesson.fieldTag} ／ {lesson.linkedExams.join("・")}</p>
    <nav aria-label="各問へ">{lesson.questions.map((item, i) =>
      <a key={item.title} href={`#q${i + 1}`} title={item.title}>問{i + 1}</a>)}</nav>
    {lesson.questions.map((item, i) => {
      const n = i + 1;
      const choices = item.choices.map(c => ({ ...c, reply: restoreMath(c.reply) }));
      return <DialogueQuestion key={item.title} n={n} id={`q${n}`} item={{...item, choices}}
        figure={lesson.diagrams.find(d => d.usedInQuestions.includes(n))} revealFigure />;
    })}
  </>;
}
