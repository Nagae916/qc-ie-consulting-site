import katex from "katex";

export default function LessonFormula({ value }: { value: string }) {
  const html = katex.renderToString(value, { output: "htmlAndMathml", throwOnError: true, trust: false });
  return <span className="lesson-formula" dangerouslySetInnerHTML={{ __html: html }} />;
}
