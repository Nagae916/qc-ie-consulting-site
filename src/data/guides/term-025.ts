export default {
  "id": "term-025",
  "title": "在庫回転率",
  "category": "production",
  "summary": "在庫回転率を、資金効率、在庫水準、SCM改善の評価指標として整理します。",
  "domainId": "logistics",
  "secondaryDomains": ["production", "management"],
  "registeredOn": null,
  "href": "/guides/engineer/inventory-turnover",
  "index": {
    "field": "production",
    "theme": "supply",
    "secondary": [
      "data"
    ],
    "themeTags": [
      "logistics",
      "economics"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-027",
      "role": "companion",
      "reason": "回転が遅い品目と金額上の重要品目を分けると、優先して在庫を見直せます。"
    },
    {
      "id": "term-028",
      "role": "companion",
      "reason": "全体の回転率だけでは隠れる過剰在庫を、管理単位ごとに見つけられます。"
    },
    {
      "id": "term-029",
      "role": "companion",
      "reason": "供給側に補充を任せた後も、在庫量と売れ方の変化を比べられます。"
    },
    {
      "id": "term-064",
      "role": "companion",
      "reason": "在庫の回転率を改善指標にするとき、納期や欠品の目標も合わせて追えます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "在庫回転率は高ければ高いほど優秀だから、在庫をとことん減らせばいいキュ？",
      "ai": "回転率だけを追いすぎると、欠品や緊急手配が増えて機会損失や追加コストを招くピヨ。資金効率と欠品リスクのバランスを見ながら、品目ごとの適正水準で管理することが大切ピヨ。"
    },
    "birdEyeTakeaway": "在庫回転率は一定期間に在庫が何回入れ替わったかを示す効率指標であり、在庫回転日数や欠品率とセットで適正水準を判断する。",
    "practicalPoints": [
      "全社平均だけで判断せず、ABC分析で売れ筋品目と滞留・死蔵在庫を分けて回転率を監視する。",
      "分子（売上原価や出庫量）と分母（平均在庫高や平均在庫数）の単位・評価基準を必ず揃えて算出する。",
      "回転率の改善施策（ロット縮小・リードタイム短縮）と並行し、サービス率や欠品件数の悪化がないか確認する。"
    ]
  },
  "quiz": {
    "question": "年間の売上原価が600万円、平均在庫が100万円なら在庫回転率は？",
    "choices": [
      "年0.17回",
      "年6回",
      "年60回"
    ],
    "answerIndex": 1,
    "explanation": "期間中の売上原価を、同じ原価基準の平均在庫で割ります。"
  }
};
