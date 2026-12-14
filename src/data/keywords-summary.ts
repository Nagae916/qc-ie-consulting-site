// Build-time projections. Do not import the full catalog in a client component.
import summaries from "./.catalog/summaries.json";
import rows from "./.catalog/index-rows.json";
import standalone from "./.catalog/standalone.json";
import type domains from "./domains.json";
import type {TermCategory, TermRow} from "./term-hierarchy";
export type DomainId = keyof typeof domains;
export type KeywordSummary = {
  id:string; title:string; reading?:string; category:TermCategory; summary:string;
  domainId:DomainId; secondaryDomains?:DomainId[]; registeredOn:string|null; href:string;
};
export const keywordsSummary = summaries as KeywordSummary[];
export const indexRows = rows as TermRow[];
export const standalonePaths = standalone as string[];
