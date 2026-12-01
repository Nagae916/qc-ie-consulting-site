export default {
  "id": "term-074",
  "title": "FMEA",
  "featuredOnMap": true,
  "category": "quality",
  "summary": "FMEAを、故障モード、影響、原因、優先度評価、予防的品質保証の観点から整理します。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/engineer/fmea",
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
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "応用",
    "aliases": [
      "故障モード影響解析",
      "FMEA"
    ]
  },
  "related": [
    {
      "id": "term-003",
      "role": "companion",
      "reason": "狙った機能が失われる故障のしかたを考え、設計に対策を戻せます。"
    },
    {
      "id": "term-073",
      "role": "companion",
      "reason": "レビュー前に部品や作業ごとの故障を洗い出すと、未対策の項目が見えます。"
    },
    {
      "id": "term-075",
      "role": "companion",
      "reason": "部品の故障から影響を見るFMEAと、結果から原因をたどるFTAを使い分けられます。"
    },
    {
      "id": "term-076",
      "role": "companion",
      "reason": "性能が不安定になる条件を知ると、故障モードに対する設計上の予防策を選べます。"
    }
  ],
  "quiz": {
    "question": "FMEAでは最初にどんな問いを立てますか。",
    "choices": [
      "最終事故は一つの原因だけで起きるか",
      "設備の購入価格は平均いくらか",
      "各部品や工程がどんな形で故障し、その影響は何か"
    ],
    "answerIndex": 2,
    "explanation": "個々の故障のしかたから影響をたどり、優先して手を打つ対象を絞ります。"
  }
};
