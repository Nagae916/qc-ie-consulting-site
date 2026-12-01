export default {
  "id": "term-018",
  "title": "BOM",
  "category": "production",
  "summary": "BOMを、部品構成、MRP、原価管理、設計変更、サプライチェーン管理の観点から整理します。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/engineer/bom",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning",
      "digital"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "部品表",
      "Bill of Materials"
    ]
  },
  "related": [
    {
      "id": "term-006",
      "role": "companion",
      "reason": "作る台数が決まると、BOMの員数を掛けて部品の総所要量を出せます。"
    },
    {
      "id": "term-019",
      "role": "companion",
      "reason": "製品の親子構成を使って、必要な部品と数量へ計画を展開できます。"
    },
    {
      "id": "term-057",
      "role": "companion",
      "reason": "共通の品目・版・員数を基幹データに持つ理由が分かります。"
    },
    {
      "id": "term-069",
      "role": "companion",
      "reason": "部品表の親子構成と員数の改版を、設計から保守まで追う理由が分かります。"
    }
  ],
  "quiz": {
    "question": "台車3台、1台に車輪組4組、1組に軸受2個。軸受の総所要量は？",
    "choices": [
      "24個",
      "12個",
      "6個"
    ],
    "answerIndex": 0,
    "explanation": "親の台数と、構成図の各段で示した親一つ当たりの員数を掛けます。"
  }
};
