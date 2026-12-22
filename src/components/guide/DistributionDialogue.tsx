import data from "@/data/dialogue-batch3-stats.json";
import DialogueLesson from "./DialogueLesson";

export default function DistributionDialogue({ id }: { id: string }) {
  return <DialogueLesson id={id} modules={data.modules} />;
}
