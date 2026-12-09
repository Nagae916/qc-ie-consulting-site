import type { CertId } from "./keyword-platform";

export function certificationIds(href: string, explicit?: {certId: CertId}[]): CertId[] {
  if (explicit) return explicit.map(ref => ref.certId);
  const exam = href.split("/")[2];
  return exam === "qc" ? ["qc-kentei"] : exam === "engineer" ? ["pe-ie"] : exam === "stat" ? ["toukei-2"] : [];
}
