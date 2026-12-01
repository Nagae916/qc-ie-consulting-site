export default {
  "id": "term-096",
  "title": "品質不正防止",
  "category": "quality",
  "summary": "品質不正防止を、QMS再構築、ガバナンス、品質倫理、記録と証拠の観点から整理します。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/engineer/quality-fraud-prevention",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "qms",
      "risk",
      "digital"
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
      "id": "term-039",
      "role": "companion",
      "reason": "品質不正を個人の注意に任せず、権限分離や点検で防ぐ設計が分かります。"
    },
    {
      "id": "term-043",
      "role": "companion",
      "reason": "検査記録が改変される可能性と影響を見て、独立確認などの対策を選べます。"
    },
    {
      "id": "term-097",
      "role": "companion",
      "reason": "不正に気づいたときに事実を残し、品質や公益への懸念を伝える意味が分かります。"
    },
    {
      "id": "term-040",
      "role": "companion",
      "reason": "監査で原データや修正履歴を点検し、不正を防ぐ仕組みが働いているか確かめられます。"
    }
  ],
  "quiz": {
    "question": "検査数値の無断修正を防ぐ仕組みはどれですか。",
    "choices": [
      "原データ、修正履歴、承認を残し独立した確認をする",
      "数値を上書きして履歴を消す",
      "異常なデータを口頭でのみ伝える"
    ],
    "answerIndex": 0,
    "explanation": "記録から元の判断を追えるようにすると、異常を見つけて説明できます。"
  }
};
