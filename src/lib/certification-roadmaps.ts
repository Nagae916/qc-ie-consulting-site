import labels from "@/data/certifications.json";
import { roadmapPlan } from "@/data/roadmap-plan";
import type { CertId } from "@/data/keyword-platform";

export function resolveCertification(certId: CertId) {
  const plan = roadmapPlan.find(axis => axis.certId === certId);
  return { certId, label: labels[certId], href: plan ? "/roadmaps/" + plan.slug : null };
}
