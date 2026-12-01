export default {
  "id": "term-012",
  "title": "平均故障時間（MTTF）",
  "category": "quality",
  "summary": "故障したら交換する製品で、使い始めてから最初に故障するまでの時間の平均です。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/qc/mttf",
  "index": {
    "field": "quality",
    "theme": "reliability",
    "secondary": [
      "data"
    ],
    "themeTags": [
      "methods"
    ],
    "processTags": [
      "design",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "Mean Time to Failure"
    ]
  },
  "related": [
    {
      "id": "term-013",
      "role": "companion",
      "reason": "交換して使う部品の寿命と、修復して使う設備の利用可能な割合を区別できます。"
    },
    {
      "id": "term-011",
      "role": "companion",
      "reason": "修復して使い続ける設備と、故障したら交換する部品では、どこからどこまで測るかが違います。"
    },
    {
      "id": "term-047",
      "role": "companion",
      "reason": "交換式部品の寿命が短いと、部品交換による設備の停止が増えないか確認できます。"
    }
  ],
  "quiz": {
    "question": "MTTFの例として適している記録はどれですか。",
    "choices": [
      "同じ条件で試した新品電球が初めてつかなくなるまでの時間",
      "包装機の修復作業の時間",
      "来月の設備の稼働予定"
    ],
    "answerIndex": 0,
    "explanation": "故障したら交換する品なら、使い始めから初故障までを調べます。"
  }
};
