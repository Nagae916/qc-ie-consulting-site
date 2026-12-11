import type { CertId, FutureTerm } from "./keyword-platform";

type Stage = { level: string; focus: string; terms: (string | FutureTerm)[]; journeys: string[] };
type Axis = { slug: string; certId: CertId; axis: string; shortTitle: string; title: string; stages: Stage[]; guides: string[] };
export const roadmapPlan: Axis[] = [
  { slug: "pe-ie", certId: "pe-ie", shortTitle: "技術士", axis: "総合・最上位軸", title: "技術士（経営工学部門）", stages: [
    { level: "一次試験", focus: "基礎科目・適性科目・専門科目（経営工学の基礎体系）", terms: ["term-019","term-045","term-099"], journeys: ["d2-2","d6-5"] },
    { level: "二次筆記試験", focus: "必須科目Ⅰ・選択科目Ⅱ-1／Ⅱ-2・選択科目Ⅲ（課題抽出・解決策・リスク管理）", terms: ["term-074","term-088","term-077","customer-value"], journeys: ["d3-2","d5-1"] },
    { level: "口頭試問", focus: "業務経歴の整理・技術者倫理・総合的なエンジニアリング視点", terms: ["term-097","term-067","term-039"], journeys: ["d7-4","d4-5"] },
  ], guides: ["engineer/first-exam-roadmap","engineer/how-to-study"] },
  { slug: "qc", certId: "qc-kentei", shortTitle: "QC検定", axis: "品質管理軸", title: "QC検定（品質管理検定）", stages: [
    { level: "3級", focus: "品質管理の基本・QC7つ道具・基礎統計", terms: ["term-052","mean-median-mode","variance-std-dev",{termId:"histogram-frequency-table",label:"ヒストグラム（度数分布表）"}], journeys: ["d6-1"] },
    { level: "2級", focus: "統計的手法（検定・推定・分散分析・管理図・抜取検査）・実践TQM", terms: ["term-017","term-008","term-255"], journeys: ["d6-4","d1-4"] },
    { level: "1級", focus: "高度な統計手法・実験計画法・信頼性工学・品質経営", terms: ["term-055","term-009","hoshin-kanri"], journeys: ["d1-2","d4-1"] },
  ], guides: ["qc/learning-map"] },
  { slug: "statistics", certId: "toukei-2", shortTitle: "統計検定", axis: "データ・統計軸", title: "統計検定", stages: [
    { level: "3級", focus: "データの読み方・尺度水準・代表値・散布度・箱ひげ図など統計の土台", terms: ["scale-of-measurement","mean-median-mode","variance-std-dev","boxplot-five-number"], journeys: ["d6-1"] },
    { level: "2級", focus: "記述統計と推測統計・サンプリング・推定・仮説検定・回帰分析", terms: ["descriptive-vs-inferential","population-vs-sample","term-017",{termId:"point-and-interval-estimation",label:"点推定と区間推定（信頼区間）"}], journeys: ["d6-2"] },
    { level: "1級", focus: "数理統計・統計応用（理工学／社会科学など高度なモデリング）", terms: ["sampling-methods","term-055",{termId:"normal-distribution-3sigma",label:"正規分布（標準正規分布・3σ）"}], journeys: ["d6-3"] },
  ], guides: ["stat/data-science-stat-roadmap"] },
  { slug: "production", certId: "biz-career-production", shortTitle: "生産管理", axis: "生産・現場軸", title: "ビジネス・キャリア検定（生産管理）", stages: [
    { level: "3級", focus: "生産管理プランニング／オペレーションの基礎（工程・作業・在庫・設備）", terms: ["term-006","term-007","kanban","term-013"], journeys: ["d2-1","d3-1"] },
    { level: "2級", focus: "実践的な生産システム設計・IE・SCM・原価管理・品質保証連携", terms: ["term-098","term-020","term-078","quality-assurance-system"], journeys: ["d2-3","d4-2"] },
  ], guides: [] },
];
