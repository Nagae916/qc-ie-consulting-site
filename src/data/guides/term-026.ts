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
  "supplement": {
    "dialogue": {
      "kyu": "お客さんを待たせたくないから、全商品のサービス率は99.9%に設定するのが理想キュ？",
      "ai": "サービス率を100%に近づけるほど、必要な安全在庫は急激に跳ね上がって保管コストや廃棄リスクが膨らむピヨ。品目の重要度や欠品時の影響度に応じて目標水準をメリハリ設計するのが実務ピヨ。"
    },
    "birdEyeTakeaway": "サービス率は顧客需要に対して欠品なく即納できる割合を示す供給信頼性指標であり、安全在庫コストと欠品損失のトレードオフを踏まえて品目層別に目標を設定する。",
    "practicalPoints": [
      "サイクルサービス率（欠品が起きない発注周期の割合）と充足率（数量ベースの供給率）の定義を社内で統一する。",
      "ABC分析や重要度分類（保守部品・主力品・ロングテール品）ごとに目標サービス率を段階設定する。",
      "目標値だけでなく実測の欠品率・バックオーダー件数を定期レビューし、需要変動に応じて安全在庫を見直す。"
    ]
  },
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
