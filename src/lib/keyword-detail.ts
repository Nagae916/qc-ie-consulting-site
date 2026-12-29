import fs from "node:fs";
import path from "node:path";
import { keywordsSummary, indexRows } from "@/data/keywords-summary";
import { displayTerm, type RelationKind, type TermDetail, type TermQuiz } from "@/data/term-hierarchy";
import type { KeywordBrief, KeywordPlatform, KeywordSupplement } from "@/data/keyword-platform";

import promotions from "@/data/term-promotions.json";
import domainChapters from "@/data/domain-chapters.json";
import { resolveFutureTerm } from "./keyword-reference";
import { miniFor } from "./journeys";
import { resolveCertification } from "./certification-roadmaps";
import { certificationIds } from "@/data/term-certifications";
import { resolveRelatedNotes, type RelatedNote } from "./related-notes";
import { NOTE_PROFILE_URL } from "@/data/social";

type Lesson = {
  relatedNotes?: RelatedNote[];
  related: {id:string;role:RelationKind;reason:string}[];
  supplement?:KeywordSupplement;
  quiz?:TermQuiz; externalLinks?:{note?:string;sns?:string}; body?:string | KeywordBrief; platform?:KeywordPlatform;
};
const byId = new Map(keywordsSummary.map(term=>[term.id,term]));
// Older atlas rows store a display label instead of an ID. Only an exact catalog
// title is safe to promote; explicit IDs always take precedence.
const byTitle = new Map(keywordsSummary.map(term => [term.title, term.id]));
function displayExchange(pair: KeywordPlatform["dialogue"][number]) {
  const months = /([0-9０-９])か月/gu;
  return {
    ...pair,
    cueQuestion: pair.cueQuestion.replace(months, "$1ヶ月"),
    aiAnswer: pair.aiAnswer.replace(months, "$1ヶ月"),
  };
}
const byPage=new Map<string,typeof indexRows>();
for(const row of indexRows){
  const path=row.href.split("#")[0]!;
  const terms=byPage.get(path)??[];terms.push(row);byPage.set(path,terms);
}
export async function pageLessons(pathname:string) {
  const selected = byPage.get(pathname)??[];
  return Promise.all(selected.map(async row=>{
    const lesson:Lesson = (await import(`../data/guides/${row.termId}.ts`)).default;
    const related = lesson.related.map(({id,role,reason})=>{
      const target=byId.get(id)!;
      return {role,reason,href:target.href,label:displayTerm(target.title)};
    });
    const quiz=lesson.quiz ?? lesson.platform?.quizzes[0];
    const certs = certificationIds(row.href, typeof lesson.body === "object" ? lesson.body.certifications : lesson.platform?.certifications);
    const tree = typeof lesson.body === "object" ? lesson.body.skillTree : undefined;
    const context = promotions[row.termId as keyof typeof promotions];
    const term:TermDetail = {...row,related,certifications:certs.map(resolveCertification),
      ...(context ? {parentAnchor: context.parent} : {}),
      ...(tree ? {skillTree: tree.map(({id, role}) => {
        const target = byId.get(id)!;
        return {role, href:target.href, label:target.title};
      })} : {}),
      ...(lesson.relatedNotes?.length ? { relatedNotes: resolveRelatedNotes(lesson.relatedNotes, NOTE_PROFILE_URL, row.href) } : {}),
      ...(quiz?{quiz}:{}),...(lesson.externalLinks?{externalLinks:lesson.externalLinks}:{})};
    const linksFor=(ids:string[])=>ids.map(id=>{
      const entry=byId.get(id);
      if(!entry) throw new Error(row.termId+": unknown linked keyword "+id);
      return {href:entry.href,label:displayTerm(entry.title)};
    });
    const source=lesson.platform;
    const p: KeywordPlatform | undefined = source && {
      ...source,
      dialogue: [displayExchange(source.dialogue[0]), displayExchange(source.dialogue[1])],
    };
    const sketchSizes:Record<string,[number,number]> = {};
    for (const pair of p?.dialogue ?? []) for (const figure of [pair.questionFigure,pair.answerFigure]) {
      if (!figure || sketchSizes[figure.asset]) continue;
      const svg=fs.readFileSync(path.join(process.cwd(),"public/images/keyword",figure.asset+".svg"),"utf8");
      const box=/\bviewBox="([^"]+)"/.exec(svg)?.[1]?.trim().split(/\s+/).map(Number);
      if (!box || box.length!==4 || !(box[2]!>0 && box[3]!>0)) throw Error("Invalid viewBox: "+figure.asset);
      sketchSizes[figure.asset]=[box[2]!,box[3]!];
    }
    const chapters=(domainChapters as Record<string,{id:string;label:string}[]>)[row.domainId!];
    const journey=miniFor(row.href);
    // The same maintenance flow is read from three different starting points.
    const equipment = ["term-010", "term-012", "term-013"].includes(row.termId);
    if (p && equipment) {
      p.atlas = [
        { label: "前提・基礎", nodes: linksFor(row.termId === "term-012" ? ["term-014", "term-009"] : ["term-014"]) },
        { label: "あわせて覚える", nodes: linksFor(["term-010", "term-011", "term-012"]) },
        { label: "応用・統合", nodes: linksFor(["term-013"]) },
        { label: "発展", nodes: linksFor(["term-047"]) },
      ];
    }
    // Compact lessons replace their MDX, so expose the same links at the live anchors.
    const anchorLinks = Object.fromEntries(Object.entries(promotions)
      .filter(([, entry]) => entry.parent.startsWith(pathname + "#"))
      .map(([id, entry]) => [entry.parent.split("#")[1]!, {href:entry.href, label:byId.get(id)!.title}]));
    const lessonPage=p ? {sketchSizes,lesson:p.atlas ? {...p,atlas:p.atlas.map(group=>({...group,nodes:group.nodes.map(node=>{
        if (node.href) return node;
        const label = node.label.replace(/（(?:準備中|将来接続予定)）$/u, "");
        const termId = node.termId ?? byTitle.get(label);
        const href = termId && resolveFutureTerm({ label, termId }, byId).href;
        return href ? { label, href } : { label: label + "（準備中）" };
      })}))} : p,
      ...(Object.keys(anchorLinks).length ? {anchorLinks} : {}),
      ...(journey ? {journey} : {}),
      ...(p.chapterId && chapters ? {unit:{steps:chapters,current:p.chapterId}} : {}),
      ...(!source?.atlas ? {inlineSupplement:true} : {}),
      links:{
      prerequisites:linksFor(p.related.prerequisites),
      extensions:linksFor(p.related.extensions),
    }} : null;
    return {term,body:lesson.body,supplement:lesson.supplement,lessonPage,journey};
  }));
}
