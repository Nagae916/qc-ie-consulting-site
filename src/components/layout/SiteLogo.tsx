import Image from "next/image";
import { siteIdentity } from "@/data/n-ie-lab";
import styles from "./SiteLogo.module.css";

export function SiteLogo() {
  return (
    <Image
      className={styles.logo}
      src="/images/brand/torinome_logo_master_sans_light.png"
      alt={`${siteIdentity.name} 経営工学を俯瞰する図解ラボ`}
      width={1704}
      height={325}
      unoptimized
      loading="eager"
    />
  );
}
