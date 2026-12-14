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
