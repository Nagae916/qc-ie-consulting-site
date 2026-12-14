import type { DomainId } from "@/data/keywords-summary";
import stations from "../../../public/images/fields/stations.json";
import styles from "./DomainPanorama.module.css";

export function domainMapHref(domain: DomainId): `/#tab-${string}` {
  return `/#tab-${stations[domain].id}`;
}

export function DomainPanorama({ domain }: { domain: DomainId }) {
  const { name, number } = stations[domain];
  const src = `/images/fields/${domain}`;
  return <figure className={styles.field}>
    <picture key={domain}>
      <source type="image/webp" srcSet={`${src}.webp`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${src}.png`} width="1440" height="128" alt=""
        onError={({ currentTarget: img }) => {
          const webp = img.previousElementSibling;
          if (webp?.hasAttribute("srcset")) webp.removeAttribute("srcset");
          else img.style.visibility = "hidden";
        }} />
    </picture>
    <figcaption><b>フィールド {number}</b>{name}</figcaption>
  </figure>;
}
