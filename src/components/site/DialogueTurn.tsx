import type { ReactNode } from "react";
import styles from "./DialogueTurn.module.css";

export function DialogueTurn({speaker, costume, children}: {
  speaker: "kyu" | "ai";
  costume: string;
  children: ReactNode;
}) {
  return <div className={styles.turn} data-speaker={speaker}>
    <div className={styles.portrait}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/cast/domains/${speaker}_domain_${costume}.png`} loading="lazy" alt="" width={96} height={96} />
      <span>{speaker === "kyu" ? "キュー" : "アイ"}</span>
    </div>
    <p className={styles.bubble}>{children}</p>
  </div>;
}
