export default {
  "id": "term-014",
  "title": "保守点検",
  "category": "quality",
  "summary": "設備の劣化や異常を点検し、必要な保守につなげる。",
  "domainId": "production",
  "registeredOn": null,
  "href": "/guides/engineer/maintenance-generations#service-inspection",
  "index": {
    "field": "quality",
    "theme": "reliability",
    "secondary": [
      "production"
    ],
    "themeTags": [
      "planning",
      "risk"
    ],
    "processTags": [
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "入門",
    "aliases": []
  },
  "related": [
    {
      "id": "term-009",
      "role": "companion",
      "reason": "点検で観察する場所を、設備が機能を失いやすいところから決められます。"
    },
    {
      "id": "term-045",
      "role": "companion",
      "reason": "点検箇所と異常時の対応を手順にすると、担当者間の判断差を抑えられます。"
    },
    {
      "id": "term-046",
      "role": "companion",
      "reason": "点検結果が変わったとき、部品の切替時期などの記録と照合できます。"
    }
  ],
  "quiz": {
    "question": "点検記録を後日の保全判断に使うには何を残しますか。",
    "choices": [
      "担当者名だけ",
      "運転日報の表紙だけ",
      "日付、点検箇所、状態と異常時の対応"
    ],
    "answerIndex": 2,
    "explanation": "箇所と状態を残すと、前回からの変化や異常の再発を追えます。"
  }
};
