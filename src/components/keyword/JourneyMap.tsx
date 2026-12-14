import {questPath,journeyPosition,type JourneyMini} from "@/data/keyword-journey";
import s from "./JourneyMap.module.css";

export function JourneyMiniBar({journey:q,currentHref}:{journey:JourneyMini;currentHref:string}) {
  const n=q.current;
  if(n<0 || !currentHref)return null;
  const previous=q.steps.slice(0,n).reverse().find(t=>t.href);
  return <nav className={s.mini} aria-label="学習ステップの現在地">
    <div><a href={questPath(q)+"?step="+(n+1)}>{q.title} →</a><span className={s.here}>▶ 今ここ</span></div>
    <div><span>{n<q.coreCount?journeyPosition(n,q.coreCount,q.mode).hud:"習得スキル"}　{q.steps[n]!.label}</span>{previous?.href && <a href={previous.href}>← 前のステップへ</a>}</div>
    <ol className={s.track} aria-label="各ステップ">{q.steps.slice(0,q.coreCount).map((step,i)=><li key={i} aria-current={i===n?"step":undefined}>{step.href?<a href={step.href} aria-label={journeyPosition(i,q.coreCount,q.mode).badge+" "+step.label}>{q.mode!=="numbered" && i===q.coreCount-1?"GOAL":q.mode==="bookended"?(i===0?"START":i):i+1}</a>:<span title={step.label+"（準備中）"}>{i+1}</span>}</li>)}</ol>
  </nav>;
}
