import { siteIdentity } from "@/data/n-ie-lab";
import styles from "./SiteLogo.module.css";

export function SiteLogo() {
  return (
    <span className={styles.logo}>
      <span>{siteIdentity.name}<small>経営工学を俯瞰する図解ラボ</small></span>
    </span>
  );
}
