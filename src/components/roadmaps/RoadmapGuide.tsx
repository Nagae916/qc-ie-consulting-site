import Image from "next/image";
import Link from "next/link";
import { mascotExpression } from "@/lib/mascot-expression";
import styles from "./RoadmapGuide.module.css";

export function RoadmapLink({href}:{href:string}) {
  return <Link className={styles.action} href={href}>▶ 合格ロードマップ本編を見る</Link>;
}

export function RoadmapDialogue({management=false}: {management?:boolean}) {
  const turns: [string,string][] = management ? [
    ["/images/cast/domains/kyu_domain_04_management.png", "技術士（経営工学部門）は一次から口頭まで長い道のりだけど、どこから手をつければいいのかな。"],
    ["/images/cast/domains/ai_domain_04_management.png", "まずは一次の過去問とテキストの一元化から始めて、業務の棚卸し→約8ヶ月の論述対策→復元論文と模擬面接の4ステップで走り切ろう。"]
  ] : [
    [mascotExpression("kyu","worry"), "うーん、資格っていろいろあるけど……全部まとめて取らないとダメなのかキュ？ どこから手をつければいいかわからないキュ！"],
    [mascotExpression("ai","idea"), "全部を追いかける必要はないピヨ！ 全体を広く見渡す「技術士」と、専門を深める4つの資格から、いまの現場に近いひとつをつまみ食いすればいいピヨ。試験の勉強が、そのまま現場の「なぜ？」を解く武器になるピヨ！"]
  ];
  return <GuideDialogue turns={turns} />;
}

export function GuideDialogue({turns}:{turns:readonly [string,string][]}) {
  return <aside className={styles.dialogue} aria-label="キューとアイの案内">
    {turns.map(([src,line], i) => <div key={src} className={styles.turn}>
      <Image unoptimized width={72} height={72} src={src} alt={i ? "アイ" : "キュー"} />
      <p>{line.split(/(キュ？|キュ！|ピヨ。|ピヨ！)/).map((part, j) =>
        j % 2 ? <span key={j} className={styles.ending}>{part}</span> : part
      )}</p>
    </div>)}
  </aside>;
}
