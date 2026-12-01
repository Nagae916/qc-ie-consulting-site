import { glossaryIndexHref } from "./term-hierarchy";
import featured from "./.catalog/map-links.json";
import type {DomainId} from "./keywords-summary";
const term=(id:keyof typeof featured,label?:string)=>({href:featured[id].href,label:label??featured[id].title});

export type WorldStation = {
  id: string; domainId:DomainId; name: string; shortName: string; xPercent: number; yPercent: number; summary: string;
  qComment: string; iComment: string; keywords: {label: string; href: string}[]; listHref: string;
};
const guide = (label: string, slug: string) => ({label, href: "/guides/engineer/" + slug});
export const worldStations: readonly WorldStation[] = [
  {id:"lab", domainId:"design-qa", name:"設計・品質保証", shortName:"設計・品保", xPercent:18, yPercent:29, summary:"要求を測れる特性に置き換え、設計の弱点を先回りして調べます。",
    qComment:"お客さまが望む品質は、試作品のどこで確かめるの？", iComment:"品質表で要求と特性を結び、測る項目を選びます。",
    keywords:[term("term-003"),term("term-004"),term("term-074")],listHref:glossaryIndexHref({category:"quality"})},
  {id:"factory", domainId:"production", name:"工場・生産", shortName:"生産", xPercent:50, yPercent:29,summary:"数量と納期を工程に割り付け、設備を動かせる条件を整えます。",
    qComment:"いつも同じ数を作れないとき、どの記録を見るの？", iComment:"計画と実績を工程ごとに比べ、設備停止や作業の偏りを調べます。",
    keywords:[term("term-006"),term("term-007"),guide("設備保全","reliability-maintenance")],listHref:glossaryIndexHref({category:"production"})},
  {id:"port", domainId:"logistics",name:"物流センター", shortName:"物流",xPercent:81, yPercent:29,summary:"調達から配送までの流れを追い、在庫と供給のバランスを考えます。",
    qComment:"欠品を防ぐには、在庫を増やすしかないの？",iComment:"補充にかかる時間や需要の振れも合わせて見ます。",
    keywords:[term("term-020"),guide("在庫管理","inventory-management"),guide("物流","logistics")],listHref:glossaryIndexHref({tag:"logistics"})},
  {id:"guild", domainId:"management",name:"経営管理", shortName:"経営",xPercent:18, yPercent:72,summary:"必要な機能とコストを照らし、改善の効果を指標で確かめます。",
    qComment:"安く作れれば、製品の価値は必ず上がるの？",iComment:"必要な機能を確かめて、その機能にかかるコストと比べます。",
    keywords:[term("term-078"),term("term-064","KPI"),term("term-077","VE・VA")],listHref:glossaryIndexHref({tag:"economics"})},
  {id:"town", domainId:"customer-service", name:"顧客・サービス", shortName:"サービス", xPercent:42, yPercent:72, summary:"使う人の困りごとから、製品に求められる品質を整理します。",
    qComment:"「使いにくい」という声を、設計にどう渡すの？", iComment:"使う場面を聞き、製品に求める働きとして言葉にします。",
    keywords:[term("term-001"),term("term-002")],listHref:glossaryIndexHref({process:"plan"})},
  {id:"tower", domainId:"data",name:"データセンター", shortName:"データ",xPercent:66, yPercent:72,summary:"測定値のばらつきを読み、データに基づいて判断します。",
    qComment:"測定値が昨日と違うだけで、異常といえるの？",iComment:"管理図を使い、普段のばらつきでは説明しにくい変化を探します。",
    keywords:[term("term-008"),term("term-017"),term("term-099","線形計画法")],listHref:glossaryIndexHref({category:"data"})},
  {id:"cape", domainId:"csr",name:"CSR（人・環境）", shortName:"CSR",xPercent:84, yPercent:72,summary:"人材育成、技術者倫理、環境負荷から、企業の社会的責任を考えます。",
    qComment:"災害で生産が止まったら、何から再開するの？",iComment:"守るべき業務と復旧の優先順位を、平時から決めておきます。",
    keywords:[term("term-097"),term("term-087"),term("term-081")],listHref:glossaryIndexHref({category:"csr"})},
];
