import type { CertId } from "./keyword-platform";

export type Job = { id: CertId | null; sprite: string; name: string; focus: string };

export const general: Job[] = [
  { id: "pe-ie", sprite: "pe", name: "技術士（経営工学部門）", focus: "経営工学全体を俯瞰する総合職" },
];
export const specialists: Job[] = [
  { id: "qc-kentei", sprite: "qc", name: "QC検定", focus: "品質・改善" },
  { id: "biz-career-production", sprite: "production", name: "生産管理", focus: "物流・工程" },
  { id: "toukei-2", sprite: "stat", name: "統計検定", focus: "データ・数理" },
  { id: null, sprite: "ds", name: "DS検定", focus: "準備中" },
];

export const jobOrder = [...general, ...specialists].map(job => job.id);
