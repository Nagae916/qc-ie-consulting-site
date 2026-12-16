import { useEffect, useRef, useState, type ReactNode } from "react";
import s from "./ExperimentShell.module.css";

export type Frame = { name:string; value:number; caption:string };
export type Story = { frames:readonly [Frame, Frame, Frame, ...Frame[]]; conclusion:string };
type Reading = { input:string; inputValue:string; output:string; outputValue:string; extra?:{ label:string; value:string }; graph:ReactNode };
type State = "ready" | "playing" | "paused" | "finished";
const duration = 7200;
const ease = (t:number)=>t<0.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;

export function useExperimentPlayback() {
  const root=useRef<HTMLDivElement>(null);
  // Server-render the complete figure for reduced motion and readers without JS.
  const [state,setState]=useState<State>("finished"), [time,setTime]=useState(duration);
  const elapsed=useRef(duration);
  function seek(ms:number){ elapsed.current=ms; setTime(ms); }
  function restart(){ seek(0); setState("playing"); }

  useEffect(()=>{
    const media=matchMedia("(prefers-reduced-motion: reduce)");
    let observer:IntersectionObserver | undefined;
    function configure(){
      observer?.disconnect();
      if(media.matches || !("IntersectionObserver" in window)){seek(duration);setState("finished");return;}
      seek(0);setState("ready");
      observer=new IntersectionObserver(entries=>{
        if(entries.some(e=>e.isIntersecting)){
          observer?.disconnect();setState(previous=>previous==="ready"?"playing":previous);
        }
      });
      if(root.current) observer.observe(root.current);
    }
    configure();media.addEventListener("change",configure);
    return ()=>{observer?.disconnect();media.removeEventListener("change",configure);};
  },[]);

  useEffect(()=>{
    if(state!=="playing") return;
    let id=0, last:number|undefined;
    function tick(now:number){
      const next=Math.min(duration,elapsed.current+(last===undefined?0:now-last));
      last=now;seek(next);
      if(next===duration) setState("finished");
      else id=requestAnimationFrame(tick);
    }
    id=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(id);
  },[state]);

  function toggle() {
    if (state === "finished") restart();
    else setState(state === "playing" ? "paused" : "playing");
  }
  return {root, state, progress:time/duration, restart, toggle};
}

export function ExperimentShell({story,read}:{story:Story;read:(value:number)=>Reading}) {
  const {root,state,progress,restart,toggle}=useExperimentPlayback();
  const {frames}=story, position=progress*frames.length;
  const index=Math.min(frames.length-1,Math.floor(position)), frame=frames[index]!;
  const previous=frames[Math.max(0,index-1)]!;
  // Hold each endpoint briefly so the viewer can read it before the next change.
  const fraction=ease(Math.min(1,(position-index)/0.78));
  const r=read(previous.value+(frame.value-previous.value)*fraction);
  const done=state==="finished";
  return <div ref={root} className={s.figure} data-motion-story="" data-state={state}>
    <header className={s.header}><strong><small>{index+1} / {frames.length}</small>{frame.name}</strong>
      <button type="button" onClick={toggle}>
        {state==="playing"?"⏸ 一時停止":"▶ 再生"}</button>
      <button type="button" onClick={restart}>↺ もう一度</button>
    </header>
    <div className={s.track} aria-hidden="true"><i style={{transform:`scaleX(${progress})`}}/></div>
    <dl className={s.metrics}><div><dt>{r.input}</dt><dd>{r.inputValue}</dd></div>
      {r.extra && <div><dt>{r.extra.label}</dt><dd>{r.extra.value}</dd></div>}
      <div><dt>{r.output}</dt><dd>{r.outputValue}</dd></div></dl>
    <div className={s.plot}>{r.graph}</div>
    <p className={s.caption}>{frame.caption}</p>
    <div className={s.end} aria-live="polite">{done && <p><b>結論</b>{story.conclusion}</p>}</div>
  </div>;
}

export function Point({x,y}:{x:number;y:number}){
  return <circle className={s.point} cx={x} cy={y} r="4"/>;
}
