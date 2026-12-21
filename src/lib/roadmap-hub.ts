import { certificateRoadmaps, type CertificateSlug } from "@/data/certificate-roadmaps";
import { keywordsSummary } from "@/data/keywords-summary";
import { questPath } from "@/data/keyword-journey";
import { peSteps } from "@/data/pe-roadmap";
import { roadmapPlan } from "@/data/roadmap-plan";
import { displayTerm } from "@/data/term-hierarchy";
import { journeys } from "./journeys";
import { resolveFutureTerm } from "./keyword-reference";

const catalog = new Map(keywordsSummary.map(term => [term.id, term]));

function journeyLink(id:string) {
  const j = journeys.find(journey => journey.id === id);
  if (!j) throw new Error("Unknown roadmap journey: " + id);
  return {label:j.title,href:questPath(j),domain:j.domain};
}

export function buildPeRoadmap() {
  return peSteps.map(({terms,journeys,...step}) => ({
    ...step,
    terms:terms.map(([id,label]) => {
      const term = catalog.get(id);
      if (!term) throw new Error("Missing PE roadmap keyword: " + id);
      return {label,href:term.href};
    }),
    links:journeys.map(journeyLink)
  }));
}

function buildAxis({slug, certId, axis, shortTitle, title, stages}: typeof roadmapPlan[number], index:number) {
  const levels = stages.map(stage => {
    const paths = stage.journeys.map(journeyLink);
    const pinned = stage.terms.map(ref => {
      const id = typeof ref === "string" ? ref : ref.termId;
      const term = catalog.get(id);
      const label = term ? displayTerm(term.title) : typeof ref === "string" ? null : ref.label;
      if (!label) throw new Error("Missing required roadmap term: " + id);
      return resolveFutureTerm({termId:id,label}, catalog);
    });
    return {level:stage.level,focus:stage.focus,terms:pinned,
      paths};
  });
  return {detailHref:"/roadmaps/"+slug, certId, axis, shortTitle, title, number:index+1, levels};
}

const examCertIds = {qc:"qc-kentei", stat:"toukei-2", engineer:"pe-ie", production:"biz-career-production"} as const;

export function buildExamRoadmap(exam:keyof typeof examCertIds) {
  const index = roadmapPlan.findIndex(a=>a.certId===examCertIds[exam]);
  const plan = roadmapPlan[index];
  if (!plan) throw new Error("Missing roadmap for "+exam);
  return buildAxis(plan,index);
}

export type RoadmapAxisData = ReturnType<typeof buildAxis>;

export function buildCertificateRoadmap(slug: CertificateSlug) {
  const {steps,...intro} = certificateRoadmaps[slug];
  const plan = roadmapPlan.find(axis => axis.slug === slug);
  if (!plan) throw new Error("Missing roadmap: " + slug);
  const { levels } = buildAxis(plan, roadmapPlan.indexOf(plan));
  return {...intro, slug, steps:steps.map((step,index) => {
    // Production splits each grade into operations and planning, with its own references.
    const level = "journeys" in step ? undefined : levels[index];
    const paths = "journeys" in step ? step.journeys.map(journeyLink) : level?.paths;
    if (!paths?.length) throw new Error("Missing learning steps: "+slug+" step "+(index+1));
    return {
      title:step.title, duration:step.duration, tasks:step.tasks,
      id:"step-"+(index+1), badge:"STEP "+(index+1), scope:"",
      terms:[...step.termIds.map(id => {
        const term = catalog.get(id);
        if (!term) throw new Error("Missing roadmap keyword: "+id);
        return {label:displayTerm(term.title),href:term.href};
      }), ...(level?.terms.filter(t => !step.termIds.includes(t.termId)) ?? [])],
      links:paths,
      ...("practice" in step ? { practice: step.practice } : {})
    };
  })};
}
