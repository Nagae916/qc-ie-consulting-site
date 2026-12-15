import { mascotExpression } from "@/lib/mascot-expression";
import type { Expression } from "@/data/keyword-journey";

const aiPoses = {
  pointing: "/images/cast/ai_facing_left/ai_02_pointing.png",
  magnifying: "/images/cast/ai_facing_left/ai_04_magnifying_glass.png",
} as const;

type MascotProps = { size?: number } & (
  | { name: "ai" | "kyu"; expression: Expression }
  | { name: "ai"; expression: keyof typeof aiPoses }
);

export function LessonMascot({name,expression,size=58}: MascotProps) {
  const src = expression === "pointing" || expression === "magnifying"
    ? aiPoses[expression] : mascotExpression(name,expression);
  // Static pixel art must not depend on the on-demand image optimizer.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} width={size} height={size} loading="eager"
    alt="" aria-hidden="true" style={{display:"inline-block",verticalAlign:"middle",objectFit:"contain",imageRendering:"pixelated"}}/>;
}
export function HappyPair() {
  return <span aria-hidden="true"><LessonMascot name="kyu" expression="happy" size={32}/><LessonMascot name="ai" expression="happy" size={32}/></span>;
}
