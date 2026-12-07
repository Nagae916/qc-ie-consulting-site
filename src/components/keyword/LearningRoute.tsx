import { useSyncExternalStore } from "react";
import styles from "./LearningRoute.module.css";

export type Unit = { steps: { id: string; label: string }[]; current: string };
type Node = { href: string | null; label: string; termId?:string };
const keyOf=(node:Node)=>node.href ?? node.termId!;
type Route = { sources: Node[]; relation: string; targets: Node[] };
export type Tree = { routes: Route[]; current: string; note?: string };

export function UnitSteps({ unit, domain }: { unit: Unit; domain: string }) {
  return <div className={styles.unit}><p>{domain}の単元</p><ol>
    {unit.steps.map(({id,label},i)=><li key={id} aria-current={id===unit.current ? "step" : undefined}>
      <span>{i+1}.</span>{label}{id===unit.current && <small>いまここ</small>}
    </li>)}
  </ol></div>;
}

const narrow="(max-width: 767px)";
function subscribe(notify:()=>void) {
  const mq=window.matchMedia(narrow);
  mq.addEventListener("change",notify);
  return ()=>mq.removeEventListener("change",notify);
}
const isNarrow=()=>window.matchMedia(narrow).matches;
type Point = { u:number; v:number };

// Assign stations to the first layer after all their incoming lines.
function layers(routes:Route[]) {
  const nodes=new Map<string,Node>(), parents=new Map<string,Set<string>>();
  for(const {sources,targets} of routes) {
    for(const node of [...sources,...targets]) nodes.set(keyOf(node),node);
    for(const target of targets) {
      const inputs=parents.get(keyOf(target)) ?? new Set<string>();
      sources.forEach(s=>inputs.add(keyOf(s))); parents.set(keyOf(target),inputs);
    }
  }
  const seen=new Set<string>(), result:Node[][]=[];
  while(seen.size<nodes.size) {
    const next=[...nodes.values()].filter(n=>!seen.has(keyOf(n)) && [...parents.get(keyOf(n))??[]].every(id=>seen.has(id)));
    if(!next.length) throw new Error("Cyclic learning route");
    result.push(next); next.forEach(n=>seen.add(keyOf(n)));
  }
  return result;
}

export function SkillTree({tree}:{tree:Tree}) {
  const mobile=useSyncExternalStore(subscribe,isNarrow,()=>false);
  const columns=layers(tree.routes), count=Math.max(...columns.map(c=>c.length));
  const span=mobile ? 358 : count*45+12, pitch=mobile ? 84 : 320;
  const half=mobile ? 16 : 60, length=2*(half+6)+(columns.length-1)*pitch;
  const pos=new Map<string,Point>();
  columns.forEach((col,i)=>col.forEach((n,j)=>pos.set(keyOf(n),{u:half+6+i*pitch,v:span*(j+.5)/col.length})));
  // A single output of a merge sits exactly between its incoming tracks.
  for(const route of tree.routes) {
    if(route.sources.length<2 || route.targets.length!==1) continue;
    const out=pos.get(keyOf(route.targets[0]!))!;
    out.v=route.sources.reduce((sum,n)=>sum+pos.get(keyOf(n))!.v,0)/route.sources.length;
  }
  const xy=(u:number,v:number)=>mobile?[v,u] as const:[u,v] as const;
  const point=(u:number,v:number)=>xy(u,v).join(" ");
  return <nav className={styles.tree} aria-label="用語のつながり"><svg
    viewBox={mobile ? `0 0 ${span} ${length}` : `0 0 ${length} ${span}`}
    aria-label="関連用語（スキルツリー）">
    {tree.routes.map(({sources,targets,relation})=>{
      const from=sources.map(s=>pos.get(keyOf(s))!), to=targets.map(t=>pos.get(keyOf(t))!);
      const a=Math.max(...from.map(p=>p.u))+half,b=Math.min(...to.map(p=>p.u))-half;
      const join=a+(b-a)*.25, fork=b-(b-a)*.22;
      const lane=(from.length>1?from:to).reduce((sum,p,_,all)=>sum+p.v/all.length,0);
      const [x,y]=xy((join+fork)/2,lane);
      return <g key={sources.map(keyOf).join()+relation} className={styles.tracks}>
        <path d={from.map(p=>`M${point(p.u+half,p.v)} L${point(join,p.v)} L${point(join,lane)}`).join(" ")+
          ` M${point(join,lane)} L${point(fork,lane)} `+
          to.map(p=>`M${point(fork,lane)} L${point(fork,p.v)} L${point(p.u-half,p.v)}`).join(" ")} />
        {to.map((p,i)=><path key={i} d={`M${point(p.u-half-5,p.v-3)} L${point(p.u-half,p.v)} L${point(p.u-half-5,p.v+3)}`}/>)}
        <text x={x} y={y+(mobile?4:-5)}>{relation}</text>
      </g>;
    })}
    {columns.flatMap(col=>col.map(n=>{
      const p=pos.get(keyOf(n))!,[x,y]=xy(p.u,p.v), current=tree.current===n.href;
      const w=mobile?Math.min(155,span/col.length-5):half*2;
      const match=/^(.+)（([A-Za-z0-9]+)）$/.exec(n.label);
      const primary=match?.[2] ?? n.label, secondary=match?.[1];
      const words=<><text y={secondary?-1:4}>{current?"▶ ":""}{primary}</text>
        {secondary && <text className={styles.subLabel} y="12">{secondary}</text>}</>;
      return <g key={keyOf(n)} transform={`translate(${x} ${y})`}>
        {current ? <g className={styles.here} aria-current="page" aria-label={n.label}>{words}</g>
          : !n.href ? <g aria-label={n.label+"（準備中）"}>{words}</g> : <a href={n.href} aria-label={n.label}><rect x={-w/2} y="-16" width={w} height="32"/>{words}</a>}
      </g>;
    }))}
  </svg></nav>;
}
