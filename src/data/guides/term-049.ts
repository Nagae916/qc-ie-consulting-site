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
  "supplement": {
    "dialogue": {
      "kyu": "月末にまとめてどっと生産する方が、効率よく目標台数を達成できるんじゃないキュ？",
      "ai": "まとめ生産をすると、繁忙期の残業や設備負荷のピークに合わせて人員と在庫を抱えることになり、ムラがムダを生むピヨ。生産量と品種の波をならして一定のリズムで流すのが平準化ピヨ。"
    },
    "birdEyeTakeaway": "平準化は生産の『量』と『品種』のばらつきを計画的にならし、前工程やサプライヤーへの負荷変動・過剰在庫・残業の連鎖を防ぐ生産管理の土台。",
    "practicalPoints": [
      "量の平準化（日次・時間あたりの負荷均一化）と品種の平準化（小ロット交互生産）の両面で計画を組み立てる。",
      "品種切替えの頻度が増えるため、段取短縮（SMED）をセットで進めて切替えロスを抑える。",
      "完成品側の小さな緩衝在庫や販売計画の平準化協力を組み合わせ、受注の波をそのまま現場へ直撃させない。"
    ]
  },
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
