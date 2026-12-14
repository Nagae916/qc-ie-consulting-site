export default {
  "id": "term-027",
  "title": "ABC分析",
  "category": "production",
  "summary": "ABC分析を、重点品目を選び管理資源を集中するための在庫・購買・物流管理手法として整理します。",
  "domainId": "logistics",
  "secondaryDomains": ["production", "data"],
  "registeredOn": null,
  "href": "/guides/engineer/abc-analysis",
  "index": {
    "field": "production",
    "theme": "supply",
    "secondary": [
      "data"
    ],
    "themeTags": [
      "logistics",
      "methods"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "ABC分析"
    ]
  },
  "related": [
    {
      "id": "term-025",
      "role": "companion",
      "reason": "回転が遅い品目と金額上の重要品目を分けると、優先して在庫を見直せます。"
    },
    {
      "id": "term-028",
      "role": "companion",
      "reason": "どの単位で分類するかをそろえると、重点品目の選び方を再現できます。"
    },
    {
      "id": "term-029",
      "role": "companion",
      "reason": "重点品目を選んでから補充の責任を委ねると、管理資源を集中できます。"
    }
  ],
  "quiz": {
    "question": "年間使用金額でABC分析をするなら、まず何で品目を並べますか。",
    "choices": [
      "年間使用金額の大きい順",
      "商品名の五十音順",
      "棚の左から右の順"
    ],
    "answerIndex": 0,
    "explanation": "目的に合わせた重要度の指標を選び、上位に管理資源を配分します。"
  }
};
