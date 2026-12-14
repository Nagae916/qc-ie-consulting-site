export default {
  "id": "term-010",
  "title": "平均修復時間（MTTR）",
  "category": "quality",
  "summary": "故障した設備の機能を戻すのに要した修復時間を、完了した修復の件数で割った平均です。",
  "domainId": "production",
  "secondaryDomains": ["design-qa"],
  "registeredOn": null,
  "href": "/guides/qc/mttr",
  "index": {
    "field": "quality",
    "theme": "reliability",
    "secondary": [
      "production",
      "data"
    ],
    "themeTags": [
      "methods",
      "planning"
    ],
    "processTags": [
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "Mean Time to Repair"
    ]
  },
  "related": [
    {
      "id": "term-013",
      "role": "companion",
      "reason": "故障後の停止時間から、復旧にかかる時間を見積もります。"
    },
    {
      "id": "term-011",
      "role": "companion",
      "reason": "同じ設備の記録から、修復にかかる時間と、次に故障するまで動く時間を分けられます。"
    },
    {
      "id": "term-047",
      "role": "companion",
      "reason": "復旧を早めた効果が、設備効率の停止損失と、それ以外の損失のどちらに現れたか分かります。"
    }
  ],
  "quiz": {
    "question": "同じ定義で記録した2回の修復が8時間と12時間なら、MTTRは何時間ですか。",
    "choices": [
      "20時間",
      "10時間",
      "8時間"
    ],
    "answerIndex": 1,
    "explanation": "完了した2件の修復時間の合計20時間を2件で割ります。"
  }
};
