import { glossaryIndexHref, processTags, type TermDetail } from "@/data/term-hierarchy";
import styles from "./KeywordMetaBar.module.css";

export function KeywordMetaBar({term}:{term:TermDetail}) {
  return <ul className={styles.bar} aria-label="工程・関連資格">
    {term.processTags.map(process => <li key={process}><a className={styles.process} href={glossaryIndexHref({process})}>{processTags[process]}</a></li>)}
    {term.certifications?.map(({certId,label,href}) => <li key={certId} data-cert-id={certId}>
      {href ? <a href={href}>{label}</a> : <span>{label}</span>}
    </li>)}
  </ul>;
}
