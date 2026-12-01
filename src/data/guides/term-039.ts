export default {
  "id": "term-039",
  "title": "ガバナンス",
  "category": "csr",
  "summary": "ガバナンスを、組織統制、品質不正防止、リスク管理、説明責任の観点から整理します。",
  "domainId": "management",
  "registeredOn": null,
  "href": "/guides/engineer/governance",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "risk",
      "qms"
    ],
    "processTags": [
      "plan",
      "design",
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-043",
      "role": "companion",
      "reason": "組織の監督や承認を、重要なリスクから強める判断につなげられます。"
    },
    {
      "id": "term-096",
      "role": "companion",
      "reason": "品質不正を個人の注意に任せず、権限分離や点検で防ぐ設計が分かります。"
    },
    {
      "id": "term-097",
      "role": "companion",
      "reason": "技術者が懸念を伝えたときに、組織が調査や再判断に移れる経路を考えられます。"
    }
  ],
  "quiz": {
    "question": "記録改変を個人任せにせず防ぐ、ガバナンス上の対策は？",
    "choices": [
      "承認と記録の権限を分け、変更履歴を点検できるようにする",
      "記録の管理を一人の裁量だけに任せる",
      "確認を口頭だけに切り替える"
    ],
    "answerIndex": 0,
    "explanation": "権限、監督、報告のしくみがあると、組織として誤りや不正を抑えられます。"
  }
};
