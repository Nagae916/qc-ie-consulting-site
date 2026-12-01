export default {
  "id": "term-021",
  "title": "需給調整",
  "category": "production",
  "summary": "需給調整について、需要予測、生産能力、在庫、物流制約を整合させる管理として整理し、技術士答案に使える形でまとめます。",
  "domainId": "logistics",
  "registeredOn": null,
  "href": "/guides/engineer/demand-supply-adjustment",
  "index": {
    "field": "production",
    "theme": "supply",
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
      "需給調整"
    ]
  },
  "related": [
    {
      "id": "term-020",
      "role": "companion",
      "reason": "販売から供給までの流れを知ると、需要と能力の食い違いをどこで調整するか選べます。"
    },
    {
      "id": "term-095",
      "role": "companion",
      "reason": "日々の不足の調整と、部門横断で計画を合意する周期を分けて考えられます。"
    },
    {
      "id": "term-101",
      "role": "companion",
      "reason": "上流の発注が実需より大きく振れると、能力の見積もりが余計に難しくなります。"
    }
  ],
  "quiz": {
    "question": "需要予測が供給能力を上回りました。需給調整で行うことは？",
    "choices": [
      "供給を増やせる範囲と、受注や納期を調整する案を比べる",
      "能力を見ずに全件を同じ納期で約束する",
      "予測値を記録から削除する"
    ],
    "answerIndex": 0,
    "explanation": "需要と供給の差を把握し、在庫や納期も含めて調整します。"
  }
};
