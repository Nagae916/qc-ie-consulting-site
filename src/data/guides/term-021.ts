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
  "supplement": {
    "dialogue": {
      "kyu": "需要予測の精度さえ上げれば、需給調整はほとんど不要になるキュ？",
      "ai": "予測は必ず外れる前提で動くのが実務ピヨ。受注や販売の変動に合わせて生産・調達・在庫・出荷を機動的に擦り合わせ、欠品と過剰在庫の両方を抑える仕組みが需給調整ピヨ。"
    },
    "birdEyeTakeaway": "需給調整は需要の揺らぎを前提に、販売・生産・調達・在庫の制約を横断して欠品と過剰在庫の均衡を取る継続プロセス。",
    "practicalPoints": [
      "販売計画と生産・調達能力を同じ粒度と周期（月次・週次）で突き合わせ、乖離を早期に可視化する。",
      "需要急増時の代替生産や優先出荷ルール、需要減速時の減産・発注抑制基準を事前に合意しておく。",
      "営業の希望値と工場の制約を属人的に調整せず、PSI（販売・生産・在庫）データに基づく定例会議で意思決定する。"
    ]
  },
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
