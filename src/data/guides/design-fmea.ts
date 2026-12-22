export default {
  "id": "design-fmea",
  "title": "設計FMEA（DFMEA）",
  "href": "/guides/qc/design-fmea",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [],
  "registeredOn": "2026-12-22",
  "number": 116,
  "summary": "設計FMEA（DFMEA）は、製品や部品の設計段階で起こり得る故障モードとその影響を洗い出し、試作・量産前に設計変更で未然防止する解析手法です。",
  "unified_group": "信頼性・安全設計・FMEA/FTA",
  "index": {
    "field": "quality",
    "theme": "reliability",
    "secondary": [],
    "themeTags": [
      "qms",
      "risk"
    ],
    "processTags": [
      "design"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Design FMEA"
    ]
  },
  "related": [
    {
      "id": "term-074",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "process-fmea",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-073",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "rpn",
      "role": "next",
      "reason": "発展"
    }
  ],
  "body": {
    "practicalPoints": [
      "機能ごとに故障モード・原因・上位システムへの影響を体系的に整理する。",
      "量産後の検査強化よりも、構造や材料の見直しなど設計側の本質的な対策を優先する。",
      "過去の不具合知見を盛り込み、後工程での手戻りコストを大幅に抑える。"
    ],
    "dialogue": {
      "kyu": "工程FMEAがあるなら、設計FMEAまでやる必要があるのかキュ？",
      "ai": "製造工程の工夫だけでは防げない構造上の弱点があるピヨ。設計段階で故障の芽を摘んでおくことで、現場の負担と手戻りコストを根本から減らせるピヨ。"
    },
    "birdEyeTakeaway": "設計FMEAは製品機能の弱点を設計段階で先回りして潰し、量産後のトラブルと手戻りを防ぐ未然防止手法。",
    "certifications": [
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "設計FMEA（DFMEA）を実施する主な目的として、最も適切なものはどれか？",
    "choices": [
      "量産開始前に製品構造や仕様の潜在的な故障リスクを洗い出し、設計変更で未然防止すること",
      "工場の作業手順書を簡略化し、新人作業者の教育期間を短縮すること",
      "出荷後のクレーム件数を集計し、部門ごとの責任割合を算出すること"
    ],
    "explanation": "DFMEAは設計段階での潜在故障の洗い出しと設計改善による未然防止が目的です。",
    "answerIndex": 0
  }
};
