import Link from "next/link";
import {JourneyTermLinks} from "./JourneyTermLinks";
import {journeyMode,questPath,type KeywordJourney} from "@/data/keyword-journey";
import {JourneyAsset} from "./JourneyStage";
import s from "./JourneyMap.module.css";

function Glyph({kind}:{kind:"prereq"|"skill"|"hazard"}) {
  return <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges">
    {kind==="prereq"?<><rect x="2" y="3" width="12" height="10" fill="#e6efe8" stroke="#16382c" strokeWidth="2"/><path d="M5 6h6v2H5z" fill="#16382c"/><path d="M5 9h4v2H5z" fill="#f97316"/></>
      :kind==="skill"?<path d="M2 10h3v4H2zM6 6h3v8H6zM10 2h3v12h-3z" fill="#16382c"/>
      :<><path d="M8 1l7 7-7 7-7-7z" stroke="#d97706" strokeWidth="2" fill="#fef3c7"/><path d="M7 4h2v5H7zm0 6h2v2H7z" fill="#92400e"/></>}
  </svg>;
}

export function JourneyDetails({journey:q,currentHref}:{journey:KeywordJourney;currentHref:string|null}) {
  const units=journeyMode(q.steps)==="units";
  const skills=q.skills.filter((v,i)=>i<q.skillCount || (currentHref!==null && v.href===currentHref));
  return <div className={s.notes}>
    <section><h2><Glyph kind="prereq"/>{units?"前提知識":"前提知識・必要Lv"}</h2>{q.prerequisites.length?<ul className={s.prereqs}>{q.prerequisites.map((v,i)=><li key={i}>
      {!units && v.level && <span className={s.level}>{v.level}</span>}<div>{v.href && v.companion?.href?<><a href={v.href}>{v.label.split("・")[0]}</a>・<a href={v.companion.href}>{v.companion.label}</a></>:v.href?<a href={v.href}>{v.label}</a>:<>{v.label} <small>準備中</small></>}</div>
    </li>)}</ul>:<p>準備中</p>}</section>
    <section><h2><Glyph kind="skill"/>習得スキル（スキルマップ）</h2>{skills.length?<ol className={s.skills}>{skills.map((v,i)=>{
      const here=currentHref!==null && v.href===currentHref;
      const index=q.steps.findIndex(step=>v.href && step.href===v.href);
      const terms=q.steps[index]?.terms;
      return <li key={i} aria-current={here?"step":undefined}><span aria-hidden="true">{here?"▶":""}</span><span aria-hidden="true">{i+1}.</span>
        <div>{terms?<Link className={s.skillTitle} href={questPath(q)+"?step="+(index+1)} shallow scroll={false}>{v.label}</Link>:here?<strong>{v.label}</strong>:v.href?(index>=0?<Link href={questPath(q)+"?step="+(index+1)} shallow scroll={false}>{v.label}</Link>:<a href={v.href}>{v.label}</a>):<span>{v.label} <small>準備中</small></span>}{terms && <small className={s.skillTerms}><JourneyTermLinks terms={terms}/></small>}</div></li>;
    })}</ol>:<p>準備中</p>}</section>
    <section><h2><Glyph kind="hazard"/>難所（つまずき所）</h2><ol className={s.hazards}>{q.hazards.map(h=><li key={h}>{h}</li>)}</ol></section>
    <section><h2><JourneyAsset name="first-step-boots" size={16}/>最初の一歩</h2><p>{q.first}</p></section>
  </div>;
}
