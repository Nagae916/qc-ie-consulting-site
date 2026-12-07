import katex from "katex";
export default function LessonFormula({value}:{value:string}) {
  return <span dangerouslySetInnerHTML={{__html:katex.renderToString(value,{output:"mathml",throwOnError:true,trust:false})}} />;
}
