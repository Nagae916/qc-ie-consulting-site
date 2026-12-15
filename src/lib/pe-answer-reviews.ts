import { allGuides } from "contentlayer/generated";
import examData from "../../public/data/engineer/past-exam-questions.json";
import { isPublishedGuideStatus } from "./frontmatter-normalization";

const subjects = ["必須科目Ⅰ","選択科目Ⅱ-1","選択科目Ⅱ-2","選択科目Ⅲ"] as const;

// Results belong to individual questions, not to the subject group.
const examGrades = new Map([
  ["r08-i-02", "A"],
  ["r08-ii1-plm-04", "B"],
  ["r08-ii2-plm-02", "A"],
  ["r08-iii-plm-01", "A"],
]);

export function buildPeAnswerReviews() {
  const published = new Map(allGuides
    .filter(g => g.exam === "engineer" && isPublishedGuideStatus(g.status))
    .map(g => [g.url, g.title]));
  return subjects.map(subject => ({
    label:subject.replace("科目",""),
    articles:examData.questions.filter(q => q.subjectType === subject && q.answerReviewUrl)
      .sort((a,b) => b.year - a.year || a.questionNumber.localeCompare(b.questionNumber,"ja",{numeric:true}))
      .map(q => {
        const href = q.answerReviewUrl;
        const title = href && published.get(href);
        if (!title || !href) throw new Error("Missing published answer review for " + q.id);
        const grade = examGrades.get(q.id);
        return { href, title, result: grade ? `本試験結果：${grade}判定` : null };
      })
  }));
}
