export default {
  "id": "term-002",
  "title": "要求品質",
  "featuredOnMap": true,
  "category": "quality",
  "summary": "顧客の言葉で表した、製品に求められる品質。",
  "domainId": "customer-service",
  "secondaryDomains": ["design-qa"],
  "registeredOn": null,
  "href": "/guides/engineer/qfd#required-quality",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "plan",
      "design"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-001",
      "role": "companion",
      "reason": "顧客が困る場面から、製品に求める品質を使い手の言葉に整理できます。"
    },
    {
      "id": "term-004",
      "role": "companion",
      "reason": "利用者の言葉が品質表の行になるため、要望をどう整理するかが見えます。"
    },
    {
      "id": "term-005",
      "role": "companion",
      "reason": "求める品質と、満たせたかを測る特性を混同せずに書けます。"
    },
    {
      "id": "term-003",
      "role": "companion",
      "reason": "使う人が求める品質と、設計が狙う測定可能な水準の違いを整理できます。"
    }
  ],
  "quiz": {
    "question": "「持ち運ぶときに中身が漏れない」は、品質表のどちら側に書きますか。",
    "choices": [
      "設計部門が決めた寸法",
      "検査機の型番",
      "使う人が求める品質"
    ],
    "answerIndex": 2,
    "explanation": "使う人の言葉で表した望ましさは、測り方を決める前の要求品質です。"
  }
};
