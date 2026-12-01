export default {
  "id": "term-003",
  "title": "設計品質",
  "featuredOnMap": true,
  "category": "quality",
  "summary": "要求を満たすために設計で狙う品質。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/engineer/qfd#design-quality",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [
      "production"
    ],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "design"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-073",
      "role": "companion",
      "reason": "設計で狙う水準を、レビューで要求や実現根拠と照合できます。"
    },
    {
      "id": "term-074",
      "role": "companion",
      "reason": "狙った機能が失われる故障のしかたを考え、設計に対策を戻せます。"
    },
    {
      "id": "term-075",
      "role": "companion",
      "reason": "設計で防ぎたい機能喪失を起点に、成立する原因の組み合わせを洗い出せます。"
    },
    {
      "id": "term-002",
      "role": "companion",
      "reason": "使う人が求める品質と、設計が狙う測定可能な水準の違いを整理できます。"
    }
  ],
  "quiz": {
    "question": "望まれる静かさを、設計品質に落とし込む例はどれですか。",
    "choices": [
      "測定条件を決め、狙う騒音の水準を定める",
      "静かにしてほしいと聞き取るだけ",
      "出荷済み台数を数える"
    ],
    "answerIndex": 0,
    "explanation": "設計品質には、要求に応えるために設定した特性と水準が含まれます。"
  }
};
