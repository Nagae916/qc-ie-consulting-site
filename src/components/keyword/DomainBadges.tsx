import type { DomainId } from "@/data/keywords-summary";
import stations from "../../../public/images/fields/stations.json";
import styles from "./DomainBadges.module.css";

export function DomainBadges({ domainId, secondaryDomains = [] }: {
  domainId: DomainId; secondaryDomains?: DomainId[];
}) {
  return <span className={styles.badges}>
    {[domainId, ...secondaryDomains].map(id => (
      <a key={id} href={`/journeys/${id}#keywords`}>
        <span className="sr-only">{id === domainId ? "主領域：" : "関連領域："}</span>
        {stations[id].number} {stations[id].name}
      </a>
    ))}
  </span>;
}
