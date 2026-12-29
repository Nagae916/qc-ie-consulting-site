export default {
  "id": "term-029",
  "title": "VMI",
  "category": "production",
  "summary": "VMIを、供給側主導の在庫補充、情報共有、SCM全体最適の観点から整理します。",
  "domainId": "logistics",
  "secondaryDomains": ["production"],
  "registeredOn": null,
  "href": "/guides/engineer/vmi",
  "index": {
    "field": "production",
    "theme": "supply",
    "secondary": [],
    "themeTags": [
      "logistics",
      "digital"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "供給者管理在庫",
      "Vendor Managed Inventory"
    ]
  },
  "related": [
    {
      "id": "term-025",
      "role": "companion",
      "reason": "供給側に補充を任せた後も、在庫量と売れ方の変化を比べられます。"
    },
    {
      "id": "term-027",
      "role": "companion",
      "reason": "重点品目を選んでから補充の責任を委ねると、管理資源を集中できます。"
    },
    {
      "id": "term-028",
      "role": "companion",
      "reason": "供給側へ共有する品目コードと在庫の粒度を合わせる必要が分かります。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "発注業務を仕入先に丸投げしてしまえば、VMIはすぐにうまく回るキュ？",
      "ai": "ただ任せるだけでは機能しないピヨ。買い手側の実需・在庫データをタイムリーに共有し、上下限在庫や欠品時の責任範囲を合意してこそ、双方の在庫と発注負荷を下げられるピヨ。"
    },
    "birdEyeTakeaway": "VMI（ベンダー主導在庫管理）は買い手の在庫・需要データをもとに供給側が補充計画を立案・実行し、サプライチェーン全体の在庫変動と発注コストを抑える協働モデル。",
    "practicalPoints": [
      "POSデータ・出庫実績・現在庫をEDIなどで定期的に供給側へ共有できるデータ連携基盤を整える。",
      "在庫の上下限（Min/Max）、所有権移転のタイミング、欠品・過剰在庫時の責任分界を契約で明文化する。",
      "特売・季節変動・設計変更などのイベント情報は自動データだけでは拾えないため、事前に双方で共有する。"
    ]
  },
  "quiz": {
    "question": "VMIでは、合意した条件のもとで誰が補充を判断しますか。",
    "choices": [
      "顧客が毎回同じ日付に必ず発注する",
      "倉庫設備のメーカー",
      "在庫情報を共有された供給側"
    ],
    "answerIndex": 2,
    "explanation": "需要や残数を見られる供給側が、合意した条件で補充を管理します。"
  }
};
