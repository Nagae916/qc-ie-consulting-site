import { mascotExpression } from "@/lib/mascot-expression";
import type { Expression } from "@/data/keyword-journey";

export function LessonMascot({name,expression,size=58}:{name:"ai"|"kyu";expression:Expression;size?:number}) {
  // Static pixel art must not depend on the on-demand image optimizer.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={mascotExpression(name,expression)} width={size} height={size} loading="eager"
    alt="" aria-hidden="true" style={{display:"inline-block",verticalAlign:"middle",objectFit:"contain",imageRendering:"pixelated"}}/>;
}
export function HappyPair() {
  return <span aria-hidden="true"><LessonMascot name="ai" expression="happy" size={32}/><LessonMascot name="kyu" expression="happy" size={32}/></span>;
}
