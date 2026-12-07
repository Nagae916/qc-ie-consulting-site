import { keywordsSummary, indexRows } from "@/data/keywords-summary";
import { displayTerm, type RelationKind, type TermDetail, type TermQuiz } from "@/data/term-hierarchy";
import type { KeywordPlatform, TreeRef } from "@/data/keyword-platform";

import domainChapters from "@/data/domain-chapters.json";
import { resolveFutureTerm } from "./keyword-reference";
import { miniFor } from "./journeys";

type Lesson = {
  related: {id:string;role:RelationKind;reason:string}[];
  quiz?:TermQuiz; externalLinks?:{note?:string;sns?:string}; body?:string; platform?:KeywordPlatform;
};
const byId = new Map(keywordsSummary.map(term=>[term.id,term]));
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
    const term:TermDetail = {...row,related,...(quiz?{quiz}:{}),...(lesson.externalLinks?{externalLinks:lesson.externalLinks}:{})};
    const linksFor=(ids:string[])=>ids.map(id=>{
      const entry=byId.get(id);
      if(!entry) throw new Error(row.termId+": unknown linked keyword "+id);
      return {href:entry.href,label:displayTerm(entry.title)};
    });
    const p=lesson.platform;
    const treeNodes=(refs:TreeRef[])=>refs.map(ref=>{
      if(typeof ref==="string") return linksFor([ref])[0]!;
      return resolveFutureTerm(ref,byId);
    });
    const chapters=(domainChapters as Record<string,{id:string;label:string}[]>)[row.domainId!];
    const journey=miniFor(row.href);
    const lessonPage=p ? {lesson:p.atlas ? {...p,atlas:p.atlas.map(group=>({...group,nodes:group.nodes.map(node=>{
        if(!node.termId) return node;
        const {label,href}=resolveFutureTerm({label:node.label,termId:node.termId},byId);
        return href ? {label,href} : {label};
      })}))} : p,
      ...(journey ? {journey} : {}),
      ...(p.chapterId && chapters ? {unit:{steps:chapters,current:p.chapterId}} : {}),
      ...(p.skillTree ? {tree:{current:row.href,routes:p.skillTree.routes.map(r=>({
        sources:treeNodes(r.sources),relation:r.relation,targets:treeNodes(r.targets),
      })),...(p.skillTree.note ? {note:p.skillTree.note} : {})}} : {}),
      links:{
      prerequisites:linksFor(p.related.prerequisites),
      extensions:linksFor(p.related.extensions),
    }} : null;
    return {term,body:lesson.body,lessonPage,journey};
  }));
}
