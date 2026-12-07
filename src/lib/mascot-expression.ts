import type { Expression } from "@/data/keyword-journey";

export function mascotExpression(name: "kyu" | "ai", expression: Expression) {
  return `/images/mascots/v4/${name}_${expression}.png`;
}
