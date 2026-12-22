import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import s from "./DialogueSheet.module.css";

export function DialogueBubble({ speaker, children }: { speaker: "kyu" | "ai"; children: ReactNode }) {
  const kyu = speaker === "kyu";
  return <div className={s.turn} data-speaker={speaker}>
    <Image src={kyu ? "/images/mascots/v4/kyu_worry.png" : "/images/mascots/v4/ai_idea.png"}
      alt={kyu ? "キュー" : "アイ"} width={40} height={40} unoptimized />
    <div>{children}</div>
  </div>;
}

export default function DialogueSheet({title, exam, children}: {
  title: string; exam: string; children: ReactNode;
}) {
  return <main id="main-content" className={s.sheet}>
    <nav><Link href="/guides">ガイド</Link> ／ {exam === "engineer"
      ? <Link href="/guides/production">生産管理</Link>
      : <Link href={`/guides/${exam}`}>{exam === "qc" ? "QC検定" : "統計検定"}</Link>}</nav>
    <h1>{title}</h1>
    {children}
  </main>;
}
