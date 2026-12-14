export default {
  "id": "term-019",
  "title": "MRP",
  "category": "production",
  "summary": "MRPを、MPS・BOM・在庫情報・リードタイムを用いて資材所要量を計画する仕組みとして整理します。",
  "domainId": "production",
  "secondaryDomains": ["logistics"],
  "registeredOn": null,
  "href": "/guides/engineer/mrp",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning",
      "logistics"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "資材所要量計画",
      "Material Requirements Planning",
      "MRP"
    ]
  },
  "related": [
    {
      "id": "term-006",
      "role": "companion",
      "reason": "製品を作る計画から、部品をいつどれだけ手配するかへ進めます。"
    },
    {
      "id": "term-018",
      "role": "companion",
      "reason": "製品の親子構成を使って、必要な部品と数量へ計画を展開できます。"
    },
    {
      "id": "term-057",
      "role": "companion",
      "reason": "部品の手配計算に使う在庫・受発注・品目データがどこから来るか整理できます。"
    }
  ],
  "quiz": {
    "question": "品目の必要数と必要時期を展開するMRPで、製品計画と一緒に使うのは？",
    "choices": [
      "担当者の出勤表だけ",
      "部品表と在庫・調達期間",
      "製品の外観写真だけ"
    ],
    "answerIndex": 1,
    "explanation": "BOMで部品需要に展開し、在庫と納期を使って手配量と時期を考えます。"
  }
};
