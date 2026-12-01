export default {
  "id": "term-069",
  "title": "PLM",
  "category": "data",
  "summary": "PLMを、製品ライフサイクル全体の情報管理、設計・製造連携、品質作り込みの観点から整理します。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/engineer/plm",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "digital",
      "qms",
      "planning"
    ],
    "processTags": [
      "design",
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "応用",
    "aliases": [
      "製品ライフサイクル管理",
      "Product Lifecycle Management"
    ]
  },
  "related": [
    {
      "id": "term-070",
      "role": "companion",
      "reason": "製品情報の版を管理すると、設計から生産へ何を引き渡すか明確になります。"
    },
    {
      "id": "term-071",
      "role": "companion",
      "reason": "図面の改版だけでなく、作業順や工程条件も同じ製品の情報として扱えます。"
    },
    {
      "id": "term-072",
      "role": "companion",
      "reason": "設計の根拠を残しておくと、製造や組立がしやすくなる変更を追えます。"
    },
    {
      "id": "term-018",
      "role": "companion",
      "reason": "部品表の親子構成と員数の改版を、設計から保守まで追う理由が分かります。"
    }
  ],
  "quiz": {
    "question": "設計変更の版を、製造や保守が参照できる状態にしたいときに使う考え方は？",
    "choices": [
      "製品情報をライフサイクル全体で管理するPLM",
      "配送ルートだけを決めるTMS",
      "日々の段取時間だけを測ること"
    ],
    "answerIndex": 0,
    "explanation": "PLMは設計から製造・保守まで、同じ製品情報と変更履歴をつなぎます。"
  }
};
