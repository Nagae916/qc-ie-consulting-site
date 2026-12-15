import featured from "./.catalog/map-links.json";
import type {DomainId} from "./keywords-summary";
const term=(id:keyof typeof featured,label?:string)=>({href:featured[id].href,label:label??featured[id].title});

type MapTerm = ReturnType<typeof term>;

export type WorldStation = {
  id: string; domainId:DomainId; name: string;
  costume: string;
  // Keep phrases together where possible; the last phrase carries the speaker's ending.
  qComment: string[];
  iComment: string[];
  keywords: [MapTerm, MapTerm, MapTerm];
};
export const worldStations: readonly WorldStation[] = [
  {id:"lab", domainId:"design-qa", name:"設計・品質保証",
    costume:"01_design_qa",
    qComment: ["設計・品質保証では、", "製品の仕様を", "決めて、", "検査で基準を", "満たす品質を", "確かめる", "基本を", "学ぶ"],
    iComment: ["さらに", "経営工学では、", "設計段階から", "顧客の要求を", "形にし、", "故障や不良を", "未然に防ぐ", "信頼性の仕組みまで", "つくり込む"],
    keywords:[term("term-003"),term("term-004"),term("term-074")]},
  {id:"factory", domainId:"production", name:"生産・工場",
    costume:"02_production",
    qComment: ["生産・工場では、", "ものづくりの", "基本である", "QCD（品質・", "コスト・納期）を", "守る現場管理を", "学ぶ"],
    iComment: ["さらにQCDを", "達成するために、", "工場の稼働率や", "製造ラインの", "組み方、", "設備保全の", "仕組みまで", "全体を", "設計していく"],
    keywords:[term("term-006"),term("term-007"),term("term-013")]},
  {id:"port", domainId:"logistics",name:"物流・SCM",
    costume:"03_logistics_scm",
    qComment: ["物流・SCMでは、", "作った製品を", "安全・確実に", "届ける", "輸送や倉庫管理の", "基本を", "学ぶ"],
    iComment: ["さらに学術的には、", "需要予測や", "在庫の最適化、", "調達から配送まで", "サプライチェーン", "全体の流れを", "設計していく"],
    keywords:[term("term-020"),term("safety-stock"),term("term-206")]},
  {id:"guild", domainId:"management",name:"経営",
    costume:"04_management",
    qComment: ["経営では、", "売上や利益の", "目標を立てて", "会社を動かす", "マネジメントの", "基本を", "学ぶ"],
    iComment: ["さらに方針管理や", "KPIで現場と", "戦略をつなぎ、", "人材育成や", "組織の仕組みづくり", "まで一体で", "設計していく"],
    keywords:[term("term-078"),term("term-064","KPI"),term("term-077","VE・VA")]},
  {id:"town", domainId:"customer-service", name:"顧客サービス",
    costume:"05_customer_service",
    qComment: ["顧客サービスでは、", "お問い合わせ対応や", "アフターサービスで", "顧客の満足を", "支える", "基本を", "学ぶ"],
    iComment: ["さらに現場の", "保守保全や", "顧客の隠れた", "要求を吸い上げ、", "次の設計や", "品質改善へ戻す", "循環まで", "考えていく"],
    keywords:[term("term-001"),term("term-002"),term("customer-satisfaction")]},
  {id:"tower", domainId:"data",name:"統計・データ",
    costume:"06_statistics_data",
    qComment: ["統計・データでは、", "現場の数値を", "見える化し、", "平均やグラフで", "傾向をつかむ", "基本を", "学ぶ"],
    iComment: ["さらにばらつきから", "異常を見抜き、", "仮説検定や", "実験計画で", "根拠ある", "意思決定を導く", "手法まで", "身につける"],
    keywords:[term("term-052"),term("term-008"),term("term-017")]},
  {id:"cape", domainId:"csr",name:"CSR",
    costume:"07_csr",
    qComment: ["CSRでは、", "環境への配慮や", "法令順守など、", "企業が社会と", "向き合う", "基本を", "学ぶ"],
    iComment: ["さらに労働安全や", "働き方、", "技術者倫理や", "BCPまで、", "ものづくりを", "続けられる", "企業の土台を", "体系的に", "学ぶ"],
    keywords:[term("term-097"),term("term-087"),term("term-081")]},
];
