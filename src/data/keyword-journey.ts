import type { DomainId } from "./keywords-summary";

export type JourneyLink = {label:string; href:string|null};
export type JourneyStage = JourneyLink & {terms?:JourneyLink[]; description?:string; hazard?:string|null; level?:string; rank?:string; sub?:string};
export type KeywordJourney = {
  id:string; domain:DomainId; group:string; title:string; goal:string; input:string;
  output:string; first:string; hazards:string[]; steps:JourneyStage[];
  prerequisites:(JourneyLink & {level?:string; companion?:JourneyLink})[]; skills:JourneyLink[]; members:string[]; skillCount:number; lead:string;
};
export type JourneyMini = Pick<KeywordJourney,"id"|"domain"|"title"> & {steps:JourneyLink[]; coreCount:number; mode:JourneyMode; current:number};
export const questPath = (q:Pick<KeywordJourney,"domain"|"id">) => "/journeys/"+q.domain+"/"+q.id;

export type JourneyMode = "units"|"bookended"|"numbered";
export function journeyMode(steps:JourneyStage[]):JourneyMode {
  return steps[0]?.terms?"units":steps[0]?.level==="Lv.1" && steps.at(-1)?.level==="Lv.MAX"?"bookended":"numbered";
}
// The URL always uses a one-based position, even on routes with a separate START.
export function journeyPosition(index:number,count:number,mode:JourneyMode) {
  const bookended=mode==="bookended";
  const value=bookended?index:index+1, max=bookended?count-1:count;
  const badge=bookended && index===0?"START":mode!=="numbered" && index===count-1?"GOAL":"STEP "+(mode==="units"?value:String(value).padStart(2,"0"));
  return {badge,hud:"STEP "+value+" / "+max,percent:max>0?Math.round(100*value/max):0};
}
export type Expression = "normal"|"happy"|"worry"|"idea";
export type JourneyPortraits = Record<"q"|"i",Record<Expression,string>>;
