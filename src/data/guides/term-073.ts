export default {
  "id": "term-073",
  "title": "デザインレビュー",
  "category": "quality",
  "summary": "デザインレビューを、設計品質、リスク抽出、量産準備、部門横断レビューの観点から整理します。",
  "domainId": "design-qa",
  "secondaryDomains": ["customer-service"],
  "registeredOn": null,
  "href": "/guides/engineer/design-review",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms",
      "risk"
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
      "id": "term-003",
      "role": "companion",
      "reason": "設計で狙う水準を、レビューで要求や実現根拠と照合できます。"
    },
    {
      "id": "term-074",
      "role": "companion",
      "reason": "レビュー前に部品や作業ごとの故障を洗い出すと、未対策の項目が見えます。"
    },
    {
      "id": "term-075",
      "role": "companion",
      "reason": "設計審査で残った重大な事象について、成立する条件を掘り下げられます。"
    }
  ],
  "quiz": {
    "question": "試作へ進む前のデザインレビューで最も確認したいことは？",
    "choices": [
      "図面の枚数が前年と同じか",
      "要求を満たせる根拠と、残る問題への対応",
      "設計担当者の印象がよいか"
    ],
    "answerIndex": 1,
    "explanation": "関係者が要求・判断根拠・リスクを見直し、手戻りを抑えます。"
  }
};
