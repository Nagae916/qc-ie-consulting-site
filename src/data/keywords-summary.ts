// Build-time projections. Do not import the full catalog in a client component.
import summaries from "./.catalog/summaries.json";
import rows from "./.catalog/index-rows.json";
import standalone from "./.catalog/standalone.json";
import type domains from "./domains.json";
import {toIndexItem, type TermCategory, type TermRow} from "./term-hierarchy";
export type DomainId = keyof typeof domains;
export type KeywordSummary = {
  id:string; title:string; reading?:string; category:TermCategory; summary:string;
  domainId:DomainId; secondaryDomains?:DomainId[]; registeredOn:string|null; href:string;
};
export const keywordsSummary = summaries as KeywordSummary[];
export const indexRows = rows as TermRow[];
export const standalonePaths = standalone as string[];

// Keep the heading order independent of the collator's default script order.
function indexKey(term: KeywordSummary) {
  const name = term.title.normalize("NFKC");
  if (/^[0-9]/.test(name)) return { group: 1, key: name };
  if (/^[A-Za-z]/.test(name)) return { group: 2, key: name };
  return { group: 0, key: term.reading ?? name };
}

export function sortedKeywords(terms: KeywordSummary[]) {
  const collator = new Intl.Collator("ja", { numeric: true });
  return terms.map(term => ({ term, ...indexKey(term) }))
    .sort((a, b) => a.group - b.group || collator.compare(a.key, b.key)
      || collator.compare(a.term.title, b.term.title))
    .map(entry => entry.term);
}

export function buildTermIndex() {
  const byId = new Map(indexRows.map(row => [row.termId, row]));
  return sortedKeywords(keywordsSummary).map(term => toIndexItem(byId.get(term.id)!, term.domainId));
}
