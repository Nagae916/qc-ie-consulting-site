export default {
  "id": "term-006",
  "title": "生産計画",
  "featuredOnMap": true,
  "category": "production",
  "summary": "需要と能力を踏まえて生産量と時期を決める",
  "domainId": "production",
  "registeredOn": null,
  "href": "/guides/engineer/production-planning",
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
    "level": "入門",
    "aliases": [
      "生産管理"
    ]
  },
  "related": [
    {
      "id": "term-018",
      "role": "companion",
      "reason": "作る台数が決まると、BOMの員数を掛けて部品の総所要量を出せます。"
    },
    {
      "id": "term-019",
      "role": "companion",
      "reason": "製品を作る計画から、部品をいつどれだけ手配するかへ進めます。"
    },
    {
      "id": "term-057",
      "role": "companion",
      "reason": "受注や在庫のデータを共有すれば、生産計画と他部門の数字を照合できます。"
    },
    {
      "id": "term-049",
      "role": "companion",
      "reason": "需要と能力から作る数量を決めた後、品種と数量の偏りをどうならすか考えられます。"
    }
  ],
  "quiz": {
    "question": "受注が増えたとき、生産計画で最初に照合したい組み合わせはどれですか。",
    "choices": [
      "必要数量と納期、使える生産能力",
      "商品写真と製品名",
      "棚の色と工程名"
    ],
    "answerIndex": 0,
    "explanation": "いつ何個を作れるかは、需要と能力の両方を見て決めます。"
  }
};
