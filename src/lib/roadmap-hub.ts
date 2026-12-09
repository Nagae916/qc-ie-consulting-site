import { allGuides } from "contentlayer/generated";
import { keywordsSummary } from "@/data/keywords-summary";
import { questPath } from "@/data/keyword-journey";
import { roadmapPlan } from "@/data/roadmap-plan";
import { displayTerm } from "@/data/term-hierarchy";
import { journeys } from "./journeys";
import { resolveFutureTerm } from "./keyword-reference";
import { isPublishedGuideStatus } from "./frontmatter-normalization";

type Link = { label: string; href: string };
const catalog = new Map(keywordsSummary.map(term => [term.id, term]));
const guides = new Map(allGuides.filter(guide => isPublishedGuideStatus(guide.status)).map(g => [g.exam + "/" + g.slug, g]));
function guideLink(key: string): Link {
  const g = guides.get(key);
  if (!g) throw new Error("Unpublished roadmap guide: " + key);
  return {label:g.title, href:g.url};
}

function buildAxis({certId, axis, shortTitle, title, stages, guides:guideKeys}: typeof roadmapPlan[number], index:number) {
  const levels = stages.map(stage => {
    const paths = stage.journeys.map(id => {
      const j = journeys.find(journey => journey.id === id);
      if (!j) throw new Error("Unknown roadmap journey: " + id);
      return j;
    });
    const pinned = stage.terms.map(ref => {
      const id = typeof ref === "string" ? ref : ref.termId;
      const term = catalog.get(id);
      const label = term ? displayTerm(term.title) : typeof ref === "string" ? null : ref.label;
      if (!label) throw new Error("Missing required roadmap term: " + id);
      return resolveFutureTerm({termId:id,label}, catalog);
    });
    return {level:stage.level,focus:stage.focus,terms:pinned,
      paths:paths.map(j => ({label:j.title,href:questPath(j),domain:j.domain}))};
  });
  return {certId, axis, shortTitle, title, number:index+1, levels, guides:guideKeys.map(guideLink)};
}

const examCertIds = {qc:"qc-kentei", stat:"toukei-2", engineer:"pe-ie", production:"biz-career-production"} as const;

export function buildExamRoadmap(exam:keyof typeof examCertIds) {
  const index = roadmapPlan.findIndex(a=>a.certId===examCertIds[exam]);
  const plan = roadmapPlan[index];
  if (!plan) throw new Error("Missing roadmap for "+exam);
  return buildAxis(plan,index);
}

export function buildRoadmapHub() {
  return {axes:roadmapPlan.map(buildAxis), dsGuide:guideLink("stat/ds-certification-roadmap")};
}
export type RoadmapAxisData = ReturnType<typeof buildAxis>;
export type RoadmapHub = ReturnType<typeof buildRoadmapHub>;
