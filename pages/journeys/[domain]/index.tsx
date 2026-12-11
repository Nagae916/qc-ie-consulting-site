import type {GetStaticPaths,GetStaticProps} from "next";
import Link from "next/link";
import {SiteMeta} from "@/components/site/SiteMeta";
import domains from "@/data/domains.json";
import {journeys} from "@/lib/journeys";
import {questPath,type KeywordJourney} from "@/data/keyword-journey";
import s from "@/components/keyword/JourneyMap.module.css";

type Domain=keyof typeof domains;
type Card=Pick<KeywordJourney,"domain"|"id"|"group"|"goal"> & {count:number;hazard:string};
export const getStaticPaths:GetStaticPaths=()=>({paths:Object.keys(domains).map(domain=>({params:{domain}})),fallback:false});
export const getStaticProps:GetStaticProps=({params})=>{
  const domain=params?.domain;
  if(typeof domain!=="string"||!(domain in domains))return {notFound:true};
  const cards=journeys.filter(q=>q.domain===domain).map(({domain,id,group,goal,members,hazards})=>({domain,id,group,goal,count:members.length,hazard:hazards[0]}));
  return {props:{domain,cards}};
};
export default function DomainQuests({domain,cards}:{domain:Domain;cards:Card[]}){
  const title=domains[domain]+"の学習ステップ";
  return <main className={s.paper}><SiteMeta title={title} path={"/journeys/"+domain}/><div className={s.sheet}>
    <nav className={s.crumb}><Link href="/#process-board">← 経営工学ワールドマップ</Link></nav>
    <header className={s.heading}><div className={s.eyebrow}>領域別クエスト一覧</div><h1>{title}</h1></header>
    <nav className={s.tabs} aria-label="領域">{Object.entries(domains).map(([id,label])=><a key={id} href={"/journeys/"+id} aria-current={domain===id?"page":undefined}>{label}</a>)}</nav>
    <ul className={s.cards}>{cards.map((q,i)=><li key={q.id}><small>{String(i+1).padStart(2,"0")} ／ {q.count?q.count+"語":"準備中"}</small><h2><a href={questPath(q)}>{q.group} →</a></h2><p>{q.goal}</p><span className={s.warning}>難所（つまずき所）：{q.hazard}</span></li>)}</ul>
  </div></main>;
}
