import summaries from "@/data/.catalog/summaries.json";
import { worldStations } from "@/data/world-stations";
import catalog from "@/data/.catalog/journeys.json";
import {journeyMode,type KeywordJourney,type JourneyMini} from "@/data/keyword-journey";

export const journeys = (catalog as KeywordJourney[]).map(q => ({...q,title:q.group+" 学習ステップ"}));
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

const summaryByHref = new Map(summaries.map(term => [term.href, term.summary]));
export function buildStageMap(q: KeywordJourney) {
  const station = worldStations.find(s => s.domainId === q.domain);
  if (!station) throw new Error("Missing journey station: " + q.domain);
  // Keep the one-based positions used by links back from keyword lessons, including skills.
  const stages = [...q.steps, ...q.skills.filter(skill => skill.href && !q.steps.some(s => s.href === skill.href))];
  return {
    id: q.id, domain: q.domain, group: q.group, title: q.title, goal: q.goal,
    input: q.input === "準備中" ? q.steps[0]!.label : q.input, output: q.output,
    costume: station.costume, listHref: "/journeys/"+station.domainId+"#keywords",
    stages: stages.map((s: typeof q.steps[number]) => ({
      label: s.label, href: s.href,
      description: s.description || summaryByHref.get(s.href ?? "") || (s.href ? q.goal : "このステージの解説は準備中です。"),
      related: (s.terms ?? []).filter(t => t.href !== s.href)
    }))
  };
}
