import styles from "./AtlasFront.module.css";

export function AtlasCorners({kind}: {kind: "page" | "map" | "plate"}) {
  return <span aria-hidden="true" className={`${styles.corners} ${kind === "page" ? styles.pageCorners : kind === "map" ? styles.mapCorners : styles.plateCorners}`}>
    <i/><i/><i/><i/>
  </span>;
}
