import { glossaryIndexHref } from "./term-hierarchy";
import featured from "./.catalog/map-links.json";
import type {DomainId} from "./keywords-summary";
const term=(id:keyof typeof featured,label?:string)=>({href:featured[id].href,label:label??featured[id].title});

export type WorldStation = {
  id: string; domainId:DomainId; name: string; summary: string;
  costume: string; qComment: string; iComment: string; keywords: {label: string; href: string}[]; listHref: string;
};
const guide = (label: string, slug: string) => ({label, href: "/guides/engineer/" + slug});
export const worldStations: readonly WorldStation[] = [
  {id:"lab", domainId:"design-qa", name:"設計・品質保証", summary:"要求を測れる特性に置き換え、設計の弱点を先回りして調べます。",
    costume:"01_design_qa",
    qComment:"設計・品質保証では、製品の仕様を決めて、検査で基準を満たす品質を確かめる基本を学ぶよ。",
    iComment:"さらに経営工学では、設計段階から顧客の要求を形にし、故障や不良を未然に防ぐ信頼性の仕組みまでつくり込むんだ。",
    keywords:[term("term-003"),term("term-004"),term("term-074")],listHref:glossaryIndexHref({category:"quality"})},
  {id:"factory", domainId:"production", name:"生産・工場",summary:"数量と納期を工程に割り付け、設備を動かせる条件を整えます。",
    costume:"02_production",
    qComment:"生産・工場では、ものづくりの基本であるQCD（品質・コスト・納期）を守る現場管理を学ぶよ。",
    iComment:"さらにQCDを達成するために、工場の稼働率や製造ラインの組み方、設備保全の仕組みまで全体を設計していくんだ。",
    keywords:[term("term-006"),term("term-007"),guide("設備保全","reliability-maintenance")],listHref:glossaryIndexHref({category:"production"})},
  {id:"port", domainId:"logistics",name:"物流・SCM",summary:"調達から配送までの流れを追い、在庫と供給のバランスを考えます。",
    costume:"03_logistics_scm",
    qComment:"物流・SCMでは、作った製品を安全・確実に届ける輸送や倉庫管理の基本を学ぶよ。",
    iComment:"さらに学術的には、需要予測や在庫の最適化、調達から配送までサプライチェーン全体の流れを設計していくんだ。",
    keywords:[term("term-020"),guide("在庫管理","inventory-management"),guide("物流","logistics")],listHref:glossaryIndexHref({tag:"logistics"})},
  {id:"guild", domainId:"management",name:"経営",summary:"必要な機能とコストを照らし、改善の効果を指標で確かめます。",
    costume:"04_management",
    qComment:"経営では、売上や利益の目標を立てて会社を動かすマネジメントの基本を学ぶよ。",
    iComment:"さらに方針管理やKPIで現場と戦略をつなぎ、人材育成や組織の仕組みづくりまで一体で設計していくんだ。",
    keywords:[term("term-078"),term("term-064","KPI"),term("term-077","VE・VA")],listHref:glossaryIndexHref({tag:"economics"})},
  {id:"town", domainId:"customer-service", name:"顧客サービス", summary:"使う人の困りごとから、製品に求められる品質を整理します。",
    costume:"05_customer_service",
    qComment:"顧客サービスでは、お問い合わせ対応やアフターサービスで顧客の満足を支える基本を学ぶよ。",
    iComment:"さらに現場の保守保全や顧客の隠れた要求を吸い上げ、次の設計や品質改善へ戻す循環まで考えていくんだ。",
    keywords:[term("term-001"),term("term-002")],listHref:glossaryIndexHref({process:"plan"})},
  {id:"tower", domainId:"data",name:"統計・データ",summary:"測定値のばらつきを読み、データに基づいて判断します。",
    costume:"06_statistics_data",
    qComment:"統計・データでは、現場の数値を見える化し、平均やグラフで傾向をつかむ基本を学ぶよ。",
    iComment:"さらにばらつきから異常を見抜き、仮説検定や実験計画で根拠ある意思決定を導く手法まで身につけるんだ。",
    keywords:[term("term-008"),term("term-017"),term("term-099","線形計画法")],listHref:glossaryIndexHref({category:"data"})},
  {id:"cape", domainId:"csr",name:"CSR",summary:"人材育成、技術者倫理、環境負荷から、企業の社会的責任を考えます。",
    costume:"07_csr",
    qComment:"CSRでは、環境への配慮や法令順守など、企業が社会と向き合う基本を学ぶよ。",
    iComment:"さらに労働安全や働き方、技術者倫理やBCPまで、ものづくりを続けられる企業の土台を体系的に学ぶんだ。",
    keywords:[term("term-097"),term("term-087"),term("term-081")],listHref:glossaryIndexHref({category:"csr"})},
];
