import {existsSync} from "node:fs";
import path from "node:path";
import type {GetStaticPaths,GetStaticProps} from "next";
import {SiteMeta} from "@/components/site/SiteMeta";
import {JourneyMap} from "@/components/keyword/JourneyMap";
import {questPath,type JourneyPortraits,type Expression,type KeywordJourney} from "@/data/keyword-journey";
import {journeys} from "@/lib/journeys";

import {mascotExpression} from "@/lib/mascot-expression";

function portraitsFor(name:"kyu"|"ai"): Record<Expression,string> {
  const normal=mascotExpression(name,"normal");
  const slot=(key:Expression)=>{
    const src=mascotExpression(name,key);
    return existsSync(path.join(process.cwd(),"public",src)) ? src : normal;
  };
  return {normal,happy:slot("happy"),worry:slot("worry"),idea:slot("idea")};
}

export const getStaticPaths:GetStaticPaths=()=>({paths:journeys.map(questPath),fallback:false});
export const getStaticProps:GetStaticProps=({params})=>{
  const journey=journeys.find(q=>q.domain===params?.domain && q.id===params?.route);
  return journey?{props:{journey,portraits:{q:portraitsFor("kyu"),i:portraitsFor("ai")}}}:{notFound:true};
};
export default function Quest({journey,portraits}:{journey:KeywordJourney;portraits:JourneyPortraits}){
  return <><SiteMeta title={journey.title} path={questPath(journey)} description={journey.goal}/><JourneyMap journey={journey} portraits={portraits}/></>;
}
