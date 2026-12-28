import { glossaryIndexHref, processTags, type TermDetail } from "@/data/term-hierarchy";
import styles from "./KeywordMetaBar.module.css";
import { DomainBadges } from "./DomainBadges";

export function KeywordMetaBar({term}:{term:TermDetail}) {
  return <>
  {term.parentAnchor && term.aliases[0] && <p lang="en" className="mt-1 text-sm text-[#4a6252]">{term.aliases[0]}</p>}
  {term.domainId && !!term.secondaryDomains?.length &&
    <DomainBadges domainId={term.domainId} secondaryDomains={term.secondaryDomains} />}
  <ul className={styles.bar} aria-label="工程・関連資格">
    {term.processTags.map(process => <li key={process}><a className={styles.process} href={glossaryIndexHref({process})}>{processTags[process]}</a></li>)}
    {term.certifications?.map(({certId,label,href}) => <li key={certId} data-cert-id={certId}>
      {href ? <a href={href}>{label}</a> : <span>{label}</span>}
    </li>)}
  </ul>
  </>;
}
