import dynamic from "next/dynamic";
const Formula = dynamic(() => import("./LessonFormula"));
export function LessonText({text}:{text:string}) {
  if (!text.includes("$") && !text.includes("**")) return <>{text}</>;
  return <>{text.split(/(\$[^$]+\$|\*\*[^*]+\*\*)/g).map((part,i)=>part.startsWith("$") && part.endsWith("$") ? <Formula key={i} value={part.slice(1,-1)} /> : part.startsWith("**") && part.endsWith("**") ? <strong key={i}><LessonText text={part.slice(2,-2)}/></strong> : part)}</>;
}
