export default {
  "id": "term-026",
  "title": "サービス率",
  "category": "production",
  "summary": "サービス率を、欠品許容水準、顧客サービス、在庫方針の評価指標として整理します。",
  "domainId": "customer-service",
  "registeredOn": null,
  "href": "/guides/engineer/service-level",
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
      "id": "term-022",
      "role": "companion",
      "reason": "どこまで在庫で持つかによって、注文に応えるまでの時間が変わります。"
    },
    {
      "id": "term-024",
      "role": "companion",
      "reason": "欠品防止の目標と在庫の負担を数値で比べて、保有量を決められます。"
    },
    {
      "id": "term-102",
      "role": "companion",
      "reason": "販売実績から補充した結果を、欠品や注文の充足実績で確かめられます。"
    }
  ],
  "quiz": {
    "question": "サービス率を他拠点と比べる前にそろえるものは？",
    "choices": [
      "倉庫の床面積",
      "荷物の外箱の色",
      "注文件数、品目、数量など、満たせたかを数える単位"
    ],
    "answerIndex": 2,
    "explanation": "充足の単位や期間が違うと、同じ割合でも意味が変わります。"
  }
};
