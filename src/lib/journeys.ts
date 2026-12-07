import catalog from "@/data/.catalog/journeys.json";
import {journeyMode,type KeywordJourney,type JourneyMini} from "@/data/keyword-journey";

export const journeys = catalog as KeywordJourney[];
export function miniFor(href:string):JourneyMini|undefined {
  const q=journeys.find(q=>q.members.includes(href) || q.steps.some(s=>s.terms?.some(t=>t.href===href)));
  if (!q) return;
  const steps=q.steps.map(({label,href})=>({label,href}));
  for (const s of q.skills) if(s.href && !steps.some(step=>step.href===s.href)) steps.push(s);
  const core=q.steps.findIndex(s=>s.href===href || s.terms?.some(t=>t.href===href));
  if(core>=0) steps[core]={label:q.steps[core]!.label,href};
  const current=core<0?steps.findIndex(s=>s.href===href):core;
  return {id:q.id,domain:q.domain,title:q.title,steps,coreCount:q.steps.length,current,mode:journeyMode(q.steps)};
}
