export default {
  "id": "term-049",
  "title": "平準化",
  "category": "production",
  "summary": "平準化を、需要変動をならし、生産・物流・部品供給の負荷を安定させる考え方として整理します。",
  "domainId": "production",
  "registeredOn": null,
  "href": "/guides/engineer/heijunka",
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
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-048",
      "role": "companion",
      "reason": "必要量だけ流すには、短い周期で品種と数量の偏りをならす考え方が役立ちます。"
    },
    {
      "id": "term-094",
      "role": "companion",
      "reason": "負荷をならしても残る不足を見て、どの工程が全体を制限しているか調べられます。"
    },
    {
      "id": "term-098",
      "role": "companion",
      "reason": "部品群で作業を共通にすると、品種を混ぜた計画を実行しやすくなります。"
    },
    {
      "id": "term-006",
      "role": "companion",
      "reason": "需要と能力から作る数量を決めた後、品種と数量の偏りをどうならすか考えられます。"
    }
  ],
  "quiz": {
    "question": "週の注文量の変動を生産へそのまま流さない工夫は？",
    "choices": [
      "注文が多い日だけ全員を待機させる",
      "期間を決め、生産する量と品種の組み合わせをならす",
      "在庫状況を記録しない"
    ],
    "answerIndex": 1,
    "explanation": "平準化は品種と数量をならし、短い周期で工程負荷が偏るのを抑えます。"
  }
};
