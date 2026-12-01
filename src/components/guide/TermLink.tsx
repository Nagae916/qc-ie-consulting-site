import type { ReactNode } from "react";
import { destinations } from "@/data/workshop-phases";
export default function TermLink({ term, children }: { term: keyof typeof destinations; children?: ReactNode }) {
  return <a href={destinations[term]} className="text-teal-800 underline underline-offset-4">{children || term}</a>;
}
