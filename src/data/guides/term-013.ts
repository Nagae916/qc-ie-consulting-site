export default {
  "id": "term-013",
  "title": "アベイラビリティ",
  "category": "quality",
  "summary": "必要な時間のうち、設備を使える状態にあった時間の割合です。",
  "domainId": "production",
  "registeredOn": null,
  "href": "/guides/qc/availability",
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
    "tier": "core100",
    "level": "基礎",
    "aliases": [
      "Availability",
      "可用性",
      "稼働率"
    ]
  },
  "related": [
    {
      "id": "term-011",
      "role": "prerequisite",
      "reason": "故障まで平均何時間動くかを、同じ包装機の記録で読み取ります。"
    },
    {
      "id": "term-010",
      "role": "companion",
      "reason": "故障後の停止時間から、復旧にかかる時間を見積もります。"
    },
    {
      "id": "term-047",
      "role": "next",
      "reason": "設備が使えるかに加え、速度低下や不良も含めて生産の損失を見ます。"
    },
    {
      "id": "term-012",
      "role": "next",
      "reason": "修理せず交換する部品では、初めて壊れるまでの時間を調べます。"
    }
  ],
  "quiz": {
    "question": "包装機の故障は減っていませんが、部品交換の手順を見直し、毎回より早く運転を再開できました。直接改善したのはどれですか。",
    "choices": [
      "故障から復旧までの時間（MTTR）が短くなった",
      "故障まで動く時間（MTBF）が長くなった",
      "設備を使いたい時間が短くなった"
    ],
    "answerIndex": 0,
    "explanation": "短くなったのは停止・修復の時間です。故障までの稼働時間が同じなら、使える時間の割合が増えます。"
  }
};
