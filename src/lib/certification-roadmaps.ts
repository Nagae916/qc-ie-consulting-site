import fs from "node:fs";
import path from "node:path";
import labels from "@/data/certifications.json";
import { roadmapPlan } from "@/data/roadmap-plan";
import type { CertId } from "@/data/keyword-platform";

// A concrete Pages Router file registers a destination at build time. A future
// dynamic roadmap can pass its published getStaticPaths IDs to the same resolver.
export function resolveCertification(certId: CertId, registered: ReadonlySet<string>) {
  const hub = roadmapPlan.some(axis => axis.certId === certId) ? "/roadmaps#" + certId : null;
  return { certId, label: labels[certId], href: registered.has(certId) ? "/roadmaps/" + certId : hub };
}
const root = path.join(process.cwd(), "pages", "roadmaps");
export const registeredRoadmaps = new Set(Object.keys(labels).filter(id =>
  ["tsx","ts","jsx","js"].some(ext => [id + "." + ext, id + "/index." + ext].some(file => fs.existsSync(path.join(root, file))))));
