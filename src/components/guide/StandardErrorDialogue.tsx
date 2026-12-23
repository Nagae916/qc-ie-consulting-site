import data from "@/data/dialogue-a02-r02.json";
import DialogueLesson from "./DialogueLesson";

const reviews = {
  A02: [
    "/guides/stat/variance-covariance-correlation",
    "/guides/stat/normal-distribution",
    "/guides/qc/control-limits-vs-spec-limits",
    "/guides/stat/sum-of-squares-df-chi-square-variance",
  ],
  R02: [
    "/guides/stat/standard-deviation-vs-standard-error",
    "/guides/stat/sum-of-squares-df-chi-square-variance",
    "/guides/stat/slr-sum-of-squares-and-f-t-test",
    "/guides/engineer/twist-count-single-yarn-strength",
  ],
};

export default function StandardErrorDialogue({ id }: { id: keyof typeof reviews }) {
  return <DialogueLesson id={id} modules={data.modules} reviews={reviews[id]} />;
}
