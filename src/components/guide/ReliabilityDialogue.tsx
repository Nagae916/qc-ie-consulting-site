import { QuestionJump } from "./Practice";
import lesson from "@/data/dialogue-l02.json";
import DialogueQuestion from "./DialogueQuestion";
import { DialogueBubble } from "./DialogueSheet";
import s from "./DialogueSheet.module.css";

type Conversation = NonNullable<typeof lesson.questions[number]["dialogue3Turns"]>;

function FollowUp({ dialogue }: { dialogue: Conversation }) {
  return <div role="group" aria-label={dialogue.heading}>
    {dialogue.turns.map(({ speaker, text }) => {
      if (speaker === "学習者") return <p className={s.reader} key={text}>{text}</p>;
      return <DialogueBubble key={text} speaker={speaker === "キュー" ? "kyu" : "ai"}>
        {text.split("**").map((part, i) => i % 2 ? <strong key={i}>{part}</strong> : part)}
      </DialogueBubble>;
    })}
    <details>
      <summary>答えを確認する</summary>
      <p>{dialogue.checkAnswer}</p>
    </details>
  </div>;
}

export default function ReliabilityDialogue() {
  return <section className={s.sheet} id="l02">
    <h2>{lesson.id}｜{lesson.title}</h2>
    <p>{lesson.examTag} ／ {lesson.fieldTag}</p>
    <QuestionJump count={lesson.questions.length} prefix="l02-q" />
    {lesson.questions.map((item, i) => {
      const n = i + 1;
      return <DialogueQuestion next={n < lesson.questions.length ? `#l02-q${n + 1}` : undefined}
        key={item.title} id={`l02-q${n}`} n={n} item={item} heading="h3"
        figure={lesson.diagrams.find(d => d.usedInQuestions.includes(n))} revealFigure>
        {item.dialogue3Turns && <FollowUp dialogue={item.dialogue3Turns} />}
      </DialogueQuestion>;
    })}
  </section>;
}
