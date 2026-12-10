import Image from "next/image";
import Link from "next/link";
import { mascotExpression } from "@/lib/mascot-expression";
import styles from "./RoadmapGuide.module.css";

export function PeRoadmapLink() {
  return <Link className={styles.action} href="/roadmaps/pe-ie">▶ 合格ロードマップ本編を見る</Link>;
}

export function RoadmapDialogue({management=false}: {management?:boolean}) {
  const turns: [string,string][] = management ? [
    ["/images/cast/domains/kyu_domain_04_management.png", "技術士（経営工学部門）は範囲が広くて大変そうだけど、どんな順番で勉強を進めればいいのかな。"],
    ["/images/cast/domains/ai_domain_04_management.png", "まずは全体像と基本用語で土台を固めて、4つのステップで論文の型と実務の言語化を積み上げていこう。"]
  ] : [
    [mascotExpression("kyu","worry"), "どの資格から始めればいいか迷うけど、まずは自分の仕事に近い分野から選べばいいんだね。"],
    [mascotExpression("ai","idea"), "そうだよ。基礎から順に積み上げて、最終的には経営工学の全体像を技術士へつなげていこう。"]
  ];
  return <aside className={styles.dialogue} aria-label="キューとアイの案内">
    {turns.map(([src,line], i) => <div key={src} className={styles.turn}>
      <Image unoptimized width={72} height={72} src={src} alt={i ? "アイ" : "キュー"} />
      <p>{line}</p>
    </div>)}
  </aside>;
}
