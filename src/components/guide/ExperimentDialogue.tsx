import data from "@/data/qc1-doe-anova.json";
import DialogueLesson from "./DialogueLesson";

export default function ExperimentDialogue({ id }: { id: string }) {
  return <DialogueLesson id={id} modules={data.modules} />;
}
