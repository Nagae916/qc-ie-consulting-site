export default {
  "id": "term-089",
  "title": "サイバー・外乱対応",
  "category": "production",
  "summary": "情報システムの停止などの外乱に備え、業務の継続と復旧の手順を決める。",
  "domainId": "csr",
  "registeredOn": null,
  "href": "/guides/engineer/bcp#disruption",
  "index": {
    "field": "production",
    "theme": "continuity",
    "secondary": [],
    "themeTags": [
      "risk",
      "digital"
    ],
    "processTags": [
      "plan",
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-086",
      "role": "companion",
      "reason": "システム停止時の代替手順を試すことで、実際に回復できる時間を確認できます。"
    },
    {
      "id": "term-087",
      "role": "companion",
      "reason": "サイバー障害などを前提に、出荷を継続する手順や連絡経路を決められます。"
    },
    {
      "id": "term-088",
      "role": "companion",
      "reason": "企業間のデータやシステムへの依存を含めると、材料以外の途絶も見つけられます。"
    },
    {
      "id": "term-024",
      "role": "companion",
      "reason": "出荷システムが止まった場面も想定し、代替手段や必要な在庫を検討できます。"
    }
  ],
  "quiz": {
    "question": "システムが使えない状況でも出荷を継続するには、何を事前に決めますか。",
    "choices": [
      "普段の画面の文字色",
      "復旧した後に初めて担当者を探すこと",
      "切替条件、代替手順、必要なデータと連絡先"
    ],
    "answerIndex": 2,
    "explanation": "外乱時にも重要な作業を続けられるよう、代替手順を決めて試します。"
  }
};
