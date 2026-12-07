import type {CSSProperties} from "react";
import Image from "next/image";
import Link from "next/link";
import {useRouter} from "next/router";
import {JourneyTermLinks} from "./JourneyTermLinks";
import {JourneyStage} from "./JourneyStage";
import {questPath,journeyPosition,journeyMode,type JourneyPortraits,type JourneyStage as Stage,type JourneyMini,type KeywordJourney} from "@/data/keyword-journey";
import {JourneyDetails} from "./JourneyDetails";
import domains from "@/data/domains.json";
import s from "./JourneyMap.module.css";



export function JourneyMiniBar({journey:q,currentHref}:{journey:JourneyMini;currentHref:string}) {
  const n=q.current;
  if(n<0 || !currentHref)return null;
  const previous=q.steps.slice(0,n).reverse().find(t=>t.href);
  return <nav className={s.mini} aria-label="道のりの現在地">
    <div><a href={questPath(q)+"?step="+(n+1)}>{q.title} →</a><span className={s.here}>▶ 今ここ</span></div>
    <div><span>{n<q.coreCount?journeyPosition(n,q.coreCount,q.mode).hud:"習得スキル"}　{q.steps[n]!.label}</span>{previous?.href && <a href={previous.href}>← 前のステップへ</a>}</div>
    <ol className={s.track} aria-label="各ステップ">{q.steps.slice(0,q.coreCount).map((step,i)=><li key={i} aria-current={i===n?"step":undefined}>{step.href?<a href={step.href} aria-label={journeyPosition(i,q.coreCount,q.mode).badge+" "+step.label}>{q.mode!=="numbered" && i===q.coreCount-1?"GOAL":q.mode==="bookended"?(i===0?"START":i):i+1}</a>:<span title={step.label+"（準備中）"}>{i+1}</span>}</li>)}</ol>
  </nav>;
}

export function JourneyMap({journey:q,portraits}:{journey:KeywordJourney;portraits:JourneyPortraits}) {
  const router=useRouter();
  const steps:Stage[]=[...q.steps,...q.skills.filter(s=>s.href && !q.steps.some(t=>t.href===s.href))];
  const requested=Number(router.query.step);
  const n=Number.isInteger(requested)&&requested>=1&&requested<=steps.length ? requested-1 : 0;
  const active=steps[n]!;
  const route=questPath(q),onRoute=n<q.steps.length,last=q.steps.length-1;
  const mode=journeyMode(q.steps);
  const {percent,hud,badge}=journeyPosition(n,q.steps.length,mode);
  const expression=onRoute && (n>0 || mode!=="bookended")?"happy":"normal";
  const move=(index:number,label:string)=>index<0 || index>last?<button disabled>{label}</button>:<Link href={route+"?step="+(index+1)} shallow scroll={false}>{label}</Link>;
  return <main className={s.paper}><div className={s.sheet+" "+s.quest}>
    <nav className={s.crumb}><Link href="/#process-board">経営工学ワールドマップ</Link> ／ <a href={"/journeys/"+q.domain}>{domains[q.domain]}</a></nav>
    <header className={s.heading}><div className={s.eyebrow}>{q.group}</div><h1>{q.title}</h1><p>{q.lead}</p></header>
    <dl className={s.io}><div><dt>インプット{mode!=="units" && q.steps[0]?.level && <small>{q.steps[0].level}</small>}</dt><dd>{q.input}</dd></div><div><dt>アウトプット{mode!=="units" && q.steps[last]?.level && <small>{q.steps[last].level}</small>}</dt><dd>{q.output}</dd></div></dl>
    <div className={s.mapFrame}><div className={s.hud}><span>QUEST MAP｜{q.group}</span>{mode!=="units" && active.level && <strong>{active.level}</strong>}<b>{onRoute?hud:active.label}</b></div>
      <JourneyStage steps={q.steps} current={n} activeLabel={active.label} route={route} mode={mode} portrait={portraits.q[expression]}/>
    </div>
    <section className={s.console}><div className={s.consoleInner}>
      <div className={s.consoleTop}><Image className={s.avatar} src={portraits.i[expression]} width={64} height={64} alt="アイ"/>
        <div aria-live="polite">{active.level && <div className={s.rank}><b>{mode==="units"?badge:active.level}</b>{active.rank && <> 称号：{active.rank}</>}</div>}
          <h2>{active.href && !active.terms?<a href={active.href}>{active.label}</a>:active.label}{mode!=="units" && onRoute && <small> — {badge}</small>}</h2>
          {active.terms && <p className={s.termLinks}><JourneyTermLinks terms={active.terms}/></p>}
          {active.description && <p>{active.description}</p>}</div>
        <div className={s.actions}>{move(onRoute?n-1:last,"← 前のステップへ")}{move(n+1,"次のステップへ ▶")}</div>
      </div>
      <div className={s.status}>{onRoute && <div><b>EXP 熟練度</b><span className={s.exp} role="progressbar" aria-label="熟練度ゲージ" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>{[0,1,2,3,4].map(i=><i key={i} style={{"--fill":Math.min(100,Math.max(0,percent*5-i*100))+"%"} as CSSProperties}/>)}</span><span>{percent}%</span></div>}
        <span>アイ：足りない知識があれば下の前提・スキルからいつでも戻れるピヨ！</span></div>
    </div></section>
    <JourneyDetails journey={q} currentHref={active.href}/>
    <a href={"/journeys/"+q.domain}>← 領域別クエスト一覧へ</a>
  </div></main>;
}
