export default {
  "id": "term-011",
  "title": "平均故障間隔（MTBF）",
  "category": "quality",
  "summary": "修復して使い続ける設備について、故障に至るまでの稼働時間を故障件数で割った平均です。",
  "domainId": "design-qa",
  "secondaryDomains": ["production"],
  "registeredOn": null,
  "href": "/guides/qc/mtbf",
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
      "Mean Time Between Failures"
    ]
  },
  "related": [
    {
      "id": "term-013",
      "role": "companion",
      "reason": "故障まで平均何時間動くかを、同じ包装機の記録で読み取ります。"
    },
    {
      "id": "term-010",
      "role": "companion",
      "reason": "同じ設備の記録から、修復にかかる時間と、次に故障するまで動く時間を分けられます。"
    },
    {
      "id": "term-012",
      "role": "companion",
      "reason": "修復して使い続ける設備と、故障したら交換する部品では、どこからどこまで測るかが違います。"
    },
    {
      "id": "term-009",
      "role": "companion",
      "reason": "故障までの平均時間と、指定条件・期間で故障せず機能する度合いの違いが分かります。"
    }
  ],
  "quiz": {
    "question": "故障まで480時間と520時間稼働した2サイクルでは、平均故障間隔は何時間ですか。",
    "choices": [
      "1,000時間",
      "510時間",
      "500時間"
    ],
    "answerIndex": 2,
    "explanation": "この記録では修復時間を除いた2つの稼働時間を平均します。"
  }
};
