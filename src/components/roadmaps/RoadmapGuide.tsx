import Image from "next/image";
import Link from "next/link";
import { mascotExpression } from "@/lib/mascot-expression";
import styles from "./RoadmapGuide.module.css";
import hub from "../../../pages/roadmaps/Roadmaps.module.css";

function spoken(text: string) {
  return text.split(/(キュ[？！。]|キュ……|ピヨ[！。])/).map((part, i) =>
    i % 2 ? <span key={i} className={styles.ending}>{part}</span> : part
  );
}

export function RoadmapIntro({title, kyu, ai}: {title:string; kyu:readonly [string,string]; ai:readonly [string,string]}) {
  return <>
    <nav aria-label="パンくず" className={hub.crumb}>
      <Link href="/">トップ</Link> / <Link href="/#exam-quest">資格マップ</Link> / {title}
    </nav>
    <h1>{title}</h1>
    <RoadmapDialogue kyu={kyu} ai={ai} />
  </>;
}

export function RoadmapDialogue({kyu, ai}: {kyu:readonly [string,string]; ai:readonly [string,string]}) {
  return (
    <aside className={styles.dialogue} aria-label="キューとアイの案内">
      {([["kyu", kyu], ["ai", ai]] as const).map(([speaker, [lead, detail]]) =>
        <div key={speaker} className={styles.turn}>
          <Image unoptimized width={80} height={80} src={mascotExpression(speaker, "normal")} alt={speaker === "kyu" ? "キュー" : "アイ"} />
          <p><strong>{spoken(lead)}</strong><br />{spoken(detail)}</p>
        </div>
      )}
    </aside>
  );
}
