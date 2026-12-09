import { mascotExpression } from "@/lib/mascot-expression";
import styles from "./WorkshopMap.module.css";

export function MascotPair({ decorative = false }: { decorative?: boolean }) {
  return <span className={styles.mascotPair}>{(["kyu","ai"] as const).map(name =>
    // eslint-disable-next-line @next/next/no-img-element
    <img key={name} src={mascotExpression(name,"normal")} width={96} height={96}
      loading={decorative ? "lazy" : "eager"} alt={decorative ? "" : name==="kyu" ? "シマエナガのキュー" : "メジロのアイ"} />
  )}</span>;
}
