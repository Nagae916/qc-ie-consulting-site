import { keywordsSummary, indexRows } from "@/data/keywords-summary";
import { displayTerm, type RelationKind, type TermDetail, type TermQuiz } from "@/data/term-hierarchy";

type Lesson = {
  related: {id:string;role:RelationKind;reason:string}[];
  quiz?:TermQuiz; externalLinks?:{note?:string;sns?:string}; body?:string;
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
    const term:TermDetail = {...row,related,...(lesson.quiz?{quiz:lesson.quiz}:{}),...(lesson.externalLinks?{externalLinks:lesson.externalLinks}:{})};
    return {term,body:lesson.body};
  }));
}
