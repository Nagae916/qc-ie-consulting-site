export const fields = {quality:"品質マネジメント", production:"生産マネジメント", data:"データマネジメント"} as const;
export type Field = keyof typeof fields;
export const themes: Record<string,{field:Field; name:string}> = {
  requirements: {field:"quality", name:"顧客要求・設計品質"},
  qms: {field:"quality", name:"品質管理・QMS"},
  process: {field:"quality", name:"工程品質・問題解決"},
  reliability: {field:"quality", name:"信頼性・保全"},
  planning: {field:"production", name:"生産計画・工程設計"},
  supply: {field:"production", name:"需給調整・在庫"},
  logistics: {field:"production", name:"物流・輸配送"},
  continuity: {field:"production", name:"供給リスク・事業継続"},
  economics: {field:"production", name:"原価・投資・環境"},
  methods: {field:"data", name:"統計・実験・最適化"},
  systems: {field:"data", name:"情報システム・データ活用"},
  metrics: {field:"data", name:"経営指標・効果測定"},
};
export type Category = {theme:string; field:Field; secondary:Field[]};
export const termCategories = {
  quality:"品質マネジメント", production:"生産マネジメント",
  data:"データ・統計マネジメント", csr:"CSR・サステナビリティ",
} as const;
export const themeTags = {
  qms:"QMS・設計品質", methods:"統計・品質手法", planning:"生産計画・IE",
  logistics:"SCM・在庫・物流", economics:"原価・KPI・投資", digital:"DX・システム・OR",
  risk:"BCP・リスク・倫理", sustainability:"GX・環境・人材",
} as const;
export const processTags = {plan:"企画・営業", design:"設計・開発", ship:"生産・出荷", service:"使用・保守"} as const;
export const relationLabels = {prerequisite:"前提", companion:"併用", next:"次の一歩"} as const;
export type TermCategory = keyof typeof termCategories;
export type ThemeTag = keyof typeof themeTags;
export type ProcessTag = keyof typeof processTags;
export type Tier = "core100" | "extended";
export type Level = "入門" | "基礎" | "応用";
export type TermRow = {
  secondaryDomains?: import("./keywords-summary").DomainId[];
  termId: string; label:string; href:string; aliases:string[]; domainId?:keyof typeof import("./domains.json");
  category:TermCategory; themeTags:ThemeTag[]; processTags:ProcessTag[]; tier:Tier; level:Level;
  field?:Field; theme?:string; secondary?:Field[];
};
export type TermQuiz = {
  question:string; choices:[string,string,string]; answerIndex:0|1|2; explanation:string;
  choiceFeedback?: [string | null, string | null, string | null];
};
export type RelationKind = keyof typeof relationLabels;
export type ResolvedRelation = {role:RelationKind; label:string; href:string; reason:string};
export type TermDetail = TermRow & {quiz?:TermQuiz; related:ResolvedRelation[]; externalLinks?:{note?:string;sns?:string};
  skillTree?: Omit<ResolvedRelation, "reason">[];
  parentAnchor?: string;
  relatedNotes?: import("../lib/related-notes").RelatedNote[];
  certifications?: { certId: import("./keyword-platform").CertId; label:string; href:string|null }[]};
export type TermIndexItem = [
  id:string, label:string, href:string, aliases:string[],
  legacyFields:number, legacyTheme:number, category:number, tags:number, processes:number, domain:import("./keywords-summary").DomainId,
];
const keys = {
  legacyFields:Object.keys(fields), legacyTheme:Object.keys(themes),
  category:Object.keys(termCategories), tags:Object.keys(themeTags), processes:Object.keys(processTags),
};
export function indexValue(kind:keyof typeof keys,key:string) {
  return keys[kind].indexOf(key);
}
function mask(kind:"legacyFields"|"tags"|"processes",values:readonly string[]) {
  return values.reduce((bits,key)=>bits | (1 << indexValue(kind,key)),0);
}
export function indexMaskMatches(kind:"legacyFields"|"tags"|"processes",bits:number,key:string) {
  const i=indexValue(kind,key);
  return i>=0 && Boolean(bits & (1 << i));
}
export const toIndexItem = (t:TermRow, domain:import("./keywords-summary").DomainId):TermIndexItem =>
  [t.termId,t.label,t.href,t.aliases,mask("legacyFields",[...(t.field?[t.field]:[]),...(t.secondary??[])]),
    indexValue("legacyTheme",t.theme??""),indexValue("category",t.category),mask("tags",t.themeTags),mask("processes",t.processTags),domain];
export const indexPath = "/guides/engineer/keywords";
export const learningFilters = { all: "すべて", unlearned: "未学習", review: "復習" } as const;
export type LearningFilter = keyof typeof learningFilters;
export function indexHref(field?: string, theme?: string) {
  const params = new URLSearchParams();
  if(field) params.set("field",field);
  if(theme) params.set("theme",theme);
  return indexPath+(params.size ? "?"+params.toString() : "")+"#term-index";
}
export function glossaryIndexHref(filters: Partial<{category:TermCategory;tag:ThemeTag;process:ProcessTag;learning:LearningFilter}> = {}) {
  const params = new URLSearchParams(filters);
  return indexPath+(params.size ? "?"+params.toString() : "")+"#term-index";
}
export function displayTerm(label:string){return label==="BOM"?"部品表（BOM）":label;}
