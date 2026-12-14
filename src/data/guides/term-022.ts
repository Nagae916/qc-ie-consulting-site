export default {
  "id": "term-022",
  "title": "デカップリングポイント",
  "category": "production",
  "summary": "デカップリングポイントを、見込生産と受注生産の境界、在庫配置、短納期対応の観点から整理します。",
  "domainId": "logistics",
  "secondaryDomains": ["production"],
  "registeredOn": null,
  "href": "/guides/engineer/decoupling-point",
  "index": {
    "field": "production",
    "theme": "supply",
    "secondary": [],
    "themeTags": [
      "logistics",
      "planning"
    ],
    "processTags": [
      "plan",
      "design",
      "ship"
    ],
    "tier": "extended",
    "level": "応用",
    "aliases": []
  },
  "related": [
    {
      "id": "term-024",
      "role": "companion",
      "reason": "見込みから受注へ切り替える場所を決めると、在庫を置く場所と狙いが定まります。"
    },
    {
      "id": "term-026",
      "role": "companion",
      "reason": "どこまで在庫で持つかによって、注文に応えるまでの時間が変わります。"
    },
    {
      "id": "term-102",
      "role": "companion",
      "reason": "実需が補充や仕上げを引き起こす場所を、供給の流れで確認できます。"
    }
  ],
  "quiz": {
    "question": "共通部品を先に作り、注文が来てから仕上げる場合、デカップリングポイントはどこですか。",
    "choices": [
      "顧客に届いた後",
      "共通部品を持ち、注文を受けて仕上げに移る位置",
      "設備を購入した時点"
    ],
    "answerIndex": 1,
    "explanation": "予測で進める部分と、実際の注文で進める部分の境界です。"
  }
};
