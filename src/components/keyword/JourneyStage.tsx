import Image from "next/image";
import Link from "next/link";
import type {CSSProperties} from "react";
import {journeyPosition,type JourneyMode,type JourneyStage as Step} from "@/data/keyword-journey";
import {JourneyTermLinks} from "./JourneyTermLinks";
import s from "./JourneyStage.module.css";

type Asset = "first-step-boots";
export function JourneyAsset({name,size}:{name:Asset;size:number}) {
  return <Image unoptimized className={s.asset} src={"/images/journey/journey-"+name+".png"} alt="" width={size} height={size}/>;
}



export function JourneyStage({steps,current,activeLabel,route,mode,portrait}:{steps:Step[];current:number;activeLabel:string;route:string;mode:JourneyMode;portrait:string}) {
  const onRoute=current<steps.length;
  // Long routes use successive flights instead of compressing the step labels.
  const perFlight=Math.ceil(steps.length/Math.ceil(steps.length/6));
  return <section className={s.route} aria-label="道のり">
    <div className={s.progress}><strong>現在地：{onRoute?journeyPosition(current,steps.length,mode).hud:activeLabel}</strong>
      <span className={s.dots} aria-hidden="true">{steps.map((_,i)=><i key={i} data-state={i===current?"current":onRoute && i<current?"done":undefined}/>)}</span>
    </div>
    {Array.from({length:Math.ceil(steps.length/perFlight)},(_,flight)=>{
      const start=flight*perFlight, group=steps.slice(start,start+perFlight);
      return <div className={s.flight} key={start}><div className={s.scenery} aria-hidden="true"/>
        <ol className={s.stairs} start={start+1} aria-label="階段ステップマップ" style={{"--count":group.length} as CSSProperties}>{group.map((step,j)=>{
          const i=start+j, here=i===current, goal=i===steps.length-1, done=onRoute && i<current;
          const {badge}=journeyPosition(i,steps.length,mode);
          return <li key={i} aria-current={here?"step":undefined} data-state={here?"current":goal?"goal":done?"done":"next"}
            style={{"--rise":j} as CSSProperties}>
            <div className={s.stone}>
              <div className={s.summit}>{here && <span className={s.flag}>▶ <span>{badge} </span>今ここ</span>}
                {here && <Image className={s.asset} src={portrait} width={34} height={34} alt=""/>}
              </div>
              <div className={s.face}><div className={s.stepNo}>{goal && mode!=="numbered"?<em>{badge}</em>:badge}{mode!=="units" && step.level && <> · {step.level}</>}
                {done && <b aria-label="現在地より前">✓</b>}{goal && mode==="numbered" && <em>GOAL</em>}</div>
                {step.terms?<><Link className={s.unitTitle} href={route+"?step="+(i+1)} shallow scroll={false}>{step.label}</Link>
                  <small className={s.termNames}><JourneyTermLinks terms={step.terms}/></small></>:step.href?<Link href={here?step.href:route+"?step="+(i+1)} shallow={!here} scroll={here}>{step.label}</Link>:<span>{step.label}<small>準備中</small></span>}
              </div>
            </div>
            {step.hazard && <span className={s.hazard}>◆ 難所：{step.hazard}</span>}
          </li>;
        })}</ol>
      </div>;
    })}
  </section>;
}
