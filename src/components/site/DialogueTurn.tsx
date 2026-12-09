import type { ReactNode } from "react";
import { mascotExpression } from "@/lib/mascot-expression";
import styles from "./DialogueTurn.module.css";

export function DialogueTurn({speaker, expression, children}: {
  speaker: Parameters<typeof mascotExpression>[0];
  expression: Parameters<typeof mascotExpression>[1];
  children: ReactNode;
}) {
  return <div className={styles.turn} data-speaker={speaker}>
    <div className={styles.portrait}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={mascotExpression(speaker, expression)} alt="" width={96} height={96} />
      <span>{speaker === "kyu" ? "キュー" : "アイ"}</span>
    </div>
    <p className={styles.bubble}>{children}</p>
  </div>;
}
