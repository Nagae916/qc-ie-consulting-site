export default {
  "id": "term-079",
  "title": "NPV",
  "category": "production",
  "summary": "NPVを、設備投資、DX投資、将来キャッシュフロー、投資判断の観点から整理します。",
  "domainId": "management",
  "registeredOn": null,
  "href": "/guides/engineer/npv",
  "index": {
    "field": "production",
    "theme": "economics",
    "secondary": [
      "data"
    ],
    "themeTags": [
      "economics",
      "methods"
    ],
    "processTags": [
      "plan"
    ],
    "tier": "extended",
    "level": "応用",
    "aliases": [
      "正味現在価値",
      "Net Present Value"
    ]
  },
  "related": [
    {
      "id": "term-077",
      "role": "companion",
      "reason": "機能の違う投資案は、必要な機能を確かめてから将来の収支を比べられます。"
    },
    {
      "id": "term-078",
      "role": "companion",
      "reason": "原価改善が将来の現金の出入りをどう変えるかと、現在価値での評価をつなげられます。"
    },
    {
      "id": "term-080",
      "role": "companion",
      "reason": "使用期間の費用や回収額を、発生する時点も考慮して投資案で比較できます。"
    }
  ],
  "quiz": {
    "question": "NPVで将来の入金を現在価値に直すのはなぜですか。",
    "choices": [
      "すべての入金が今日発生したことにするため",
      "異なる時点のキャッシュフローを同じ基準で比較するため",
      "設備の取得原価を無視するため"
    ],
    "answerIndex": 1,
    "explanation": "将来のお金を割り引き、現在の投資額と同じ時点で比べます。"
  }
};
