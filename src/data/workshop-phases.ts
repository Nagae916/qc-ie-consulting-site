export const destinations = {
  "顧客要求": "/guides/qc/how-to-set-quality-standards#顧客要求",
  "要求品質": "/guides/engineer/qfd#required-quality",
  "設計品質": "/guides/engineer/qfd#design-quality",
  "品質機能展開（QFD）": "/guides/engineer/qfd",
  "品質特性": "/guides/engineer/qfd#qfd-example-title",
  "生産計画": "/guides/engineer/production-planning",
  "工程管理": "/guides/engineer/production-planning#process-control",
  "管理図": "/guides/engineer/control-chart",
  "信頼性": "/guides/qc/reliability",
  "平均修復時間（MTTR）": "/guides/qc/mttr",
  "平均故障間隔（MTBF）":"/guides/qc/mtbf",
  "平均故障時間（MTTF）":"/guides/qc/mttf",
  "アベイラビリティ":"/guides/qc/availability",
  "保守点検": "/guides/engineer/maintenance-generations#service-inspection",
  "是正処置": "/guides/engineer/capa",
  "SMED": "/guides/engineer/smed",
  "仮説検定": "/guides/stat/hypothesis-testing",
  "BOM": "/guides/engineer/bom",
  "MRP": "/guides/engineer/mrp",
} as const;

export const phases = [
  {id:"plan", name:"企画・営業", role:"お客さまが求めることを整理し、設計へ渡す出発点。", terms:["顧客要求","要求品質"]},
  {id:"design", name:"設計・開発", role:"求められた品質を、測れる数値や図面へ落とし込む。", terms:["設計品質","品質機能展開（QFD）"]},
  {id:"ship", name:"生産・出荷", role:"決まった品質と納期を守るため、工程と計画を整える。", terms:["生産計画","工程管理","管理図"]},
  {id:"service", name:"使用・保守", role:"届けたあとも安心して使ってもらうため、壊れにくさと直しやすさを支える。", terms:["信頼性","平均修復時間（MTTR）"]},
] as const;
