import { allGuides } from "contentlayer/generated";
import { questions } from "../../public/data/engineer/past-exam-questions.json";
import { isPublishedGuideStatus } from "./frontmatter-normalization";

const subjects = ["必須科目Ⅰ","選択科目Ⅱ-1","選択科目Ⅱ-2","選択科目Ⅲ"] as const;

export function buildPeAnswerReviews() {
  const published = new Map(allGuides
    .filter(g => g.exam === "engineer" && isPublishedGuideStatus(g.status))
    .map(g => [g.url, g.title]));
  return subjects.map(subject => ({
    label:subject.replace("科目",""),
    articles:questions.filter(q => q.subjectType === subject && q.answerReviewUrl)
      .sort((a,b) => b.year - a.year || a.questionNumber.localeCompare(b.questionNumber,"ja",{numeric:true}))
      .map(q => {
        const href = q.answerReviewUrl;
        const title = href && published.get(href);
        if (!title || !href) throw new Error("Missing published answer review for " + q.id);
        return {href,title};
      })
  }));
}
