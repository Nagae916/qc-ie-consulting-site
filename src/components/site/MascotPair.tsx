import styles from "./WorkshopMap.module.css";

export function MascotPair({ decorative = false }: { decorative?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={styles.mascotPair} src="/images/home/torinome-duo.webp" width={191} height={92}
    loading={decorative ? "lazy" : "eager"} alt={decorative ? "" : "シマエナガのキューとメジロのアイ"} />;
}
