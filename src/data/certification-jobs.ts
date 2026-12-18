import type { CertificateSlug } from "./certificate-roadmaps";

export type Job = { slug: "pe-ie" | CertificateSlug | null; sprite: string; name: string; focus: string };

export const general: Job[] = [
  { slug: "pe-ie", sprite: "pe", name: "技術士（経営工学部門）", focus: "経営工学全体を俯瞰する総合職" },
];
export const specialists: Job[] = [
  { slug: "qc", sprite: "qc", name: "QC検定", focus: "品質・改善" },
  { slug: "production", sprite: "production", name: "生産管理", focus: "物流・工程" },
  { slug: "statistics", sprite: "stat", name: "統計検定", focus: "データ・数理" },
  { slug: null, sprite: "ds", name: "DS検定", focus: "準備中" },
];
