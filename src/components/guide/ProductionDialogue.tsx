import data from "@/data/dialogue-production.json";
import { productionDialogues } from "@/lib/production-dialogue";
import DialogueLesson from "./DialogueLesson";

export default function ProductionDialogue({ id }: { id: keyof typeof productionDialogues }) {
  return <DialogueLesson id={id} modules={data.modules} reviews={productionDialogues[id].reviews} />;
}
