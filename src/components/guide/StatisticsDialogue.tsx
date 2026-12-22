import data from "@/data/dialogue-batch2-stats.json";
import DialogueLesson from "./DialogueLesson";

export default function StatisticsDialogue({ id }: { id: string }) {
  return <DialogueLesson id={id} modules={data.modules} />;
}
