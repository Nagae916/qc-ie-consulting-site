export default {
  "id": "term-024",
  "title": "在庫最適化",
  "category": "production",
  "summary": "在庫最適化を、欠品と過剰在庫のバランス、需給調整、レジリエンスの観点から整理します。",
  "domainId": "logistics",
  "secondaryDomains": ["production", "data"],
  "registeredOn": null,
  "href": "/guides/engineer/inventory-optimization",
  "index": {
    "field": "production",
    "theme": "supply",
    "secondary": [],
    "themeTags": [
      "logistics",
      "risk"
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
      "id": "term-022",
      "role": "companion",
      "reason": "見込みから受注へ切り替える場所を決めると、在庫を置く場所と狙いが定まります。"
    },
    {
      "id": "term-026",
      "role": "companion",
      "reason": "欠品防止の目標と在庫の負担を数値で比べて、保有量を決められます。"
    },
    {
      "id": "term-102",
      "role": "companion",
      "reason": "実需を見て補充する場合も、需要のばらつきや調達時間に合う在庫が必要です。"
    },
    {
      "id": "term-089",
      "role": "companion",
      "reason": "出荷システムが止まった場面も想定し、代替手段や必要な在庫を検討できます。"
    }
  ],
  "quiz": {
    "question": "欠品を減らすために在庫量を決めるとき、何と何を比べますか。",
    "choices": [
      "欠品による影響と在庫を保有する負担",
      "棚の高さと製品の色",
      "発注者の人数と会議室の数"
    ],
    "answerIndex": 0,
    "explanation": "需要のばらつきや補充の時間も踏まえ、サービスと保有コストのバランスを取ります。"
  }
};
