import styles from "./AtlasFront.module.css";

export function AtlasCorners({kind}: {kind: "page" | "map"}) {
  return <span aria-hidden="true" className={`${styles.corners} ${kind === "page" ? styles.pageCorners : styles.mapCorners}`}>
    <i/><i/><i/><i/>
  </span>;
}
