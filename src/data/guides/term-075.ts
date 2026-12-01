export default {
  "id": "term-075",
  "title": "FTA",
  "category": "quality",
  "summary": "FTAを、トップ事象から原因を論理展開する故障解析手法として整理します。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/engineer/fta",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms",
      "risk"
    ],
    "processTags": [
      "design",
      "service"
    ],
    "tier": "extended",
    "level": "応用",
    "aliases": [
      "故障の木解析"
    ]
  },
  "related": [
    {
      "id": "term-003",
      "role": "companion",
      "reason": "設計で防ぎたい機能喪失を起点に、成立する原因の組み合わせを洗い出せます。"
    },
    {
      "id": "term-073",
      "role": "companion",
      "reason": "設計審査で残った重大な事象について、成立する条件を掘り下げられます。"
    },
    {
      "id": "term-074",
      "role": "companion",
      "reason": "部品の故障から影響を見るFMEAと、結果から原因をたどるFTAを使い分けられます。"
    }
  ],
  "quiz": {
    "question": "FTAで最初に決めるものは？",
    "choices": [
      "分析対象となる望ましくないトップ事象",
      "交換部品の発注順",
      "監査報告書の提出順"
    ],
    "answerIndex": 0,
    "explanation": "トップ事象から、成立する原因の組み合わせを論理的にたどります。"
  }
};
