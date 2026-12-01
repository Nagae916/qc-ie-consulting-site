// Link to maintained exam collections; do not duplicate question text in the glossary.
type Status = "published" | "planned";

export type ExamStep = {
  step: string;
  title: string;
  description: string;
  href?: string;
  status: Status;
};
export const qcLearningSteps: ExamStep[] = [
  {
    step: "STEP 1",
    title: "品質管理の基本",
    description: "品質を作り込む考え方、管理対象、現場で見るべきデータを整理します。",
    href: "/guides/qc/daily-management",
    status: "published",
  },
  {
    step: "STEP 2",
    title: "QC七つ道具・新QC七つ道具",
    description: "事実を見える化し、原因追究や合意形成につなげる道具を押さえます。",
    href: "/guides/qc/qc-seven-tools",
    status: "published",
  },
  {
    step: "STEP 3",
    title: "管理図・工程能力",
    description: "工程の安定性と規格を満たす力を、ばらつきから判断します。",
    href: "/guides/stat/process-capability",
    status: "published",
  },
  {
    step: "STEP 4",
    title: "抜取検査・OC曲線",
    description: "検査で受け入れているリスクを理解し、検査設計に接続します。",
    href: "/guides/qc/oc-curve",
    status: "published",
  },
  {
    step: "STEP 5",
    title: "実験計画法・信頼性工学",
    description: "要因の影響を整理し、条件設計や信頼性向上に活かします。",
    href: "/guides/qc/design-of-experiments-basic",
    status: "published",
  },
  {
    step: "STEP 6",
    title: "品質マネジメント・QMS改善",
    description: "是正処置、標準化、内部監査を仕組みの改善につなげます。",
    href: "/guides/engineer/tqm",
    status: "published",
  },
  {
    step: "STEP 7",
    title: "技術士答案・実務改善への活用",
    description: "品質課題を、課題抽出、解決策、リスク、倫理へ展開します。",
    href: "/guides/engineer/second-exam-roadmap",
    status: "published",
  },
];
export {pastExams,engineerQuestions,qcLearningMap,qualificationLabels} from "./exams/routes";
