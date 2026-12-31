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
  "supplement": {
    "dialogue": {
      "kyu": "設備投資の採算は、将来の利益をそのまま足して投資額を超えればOKじゃないキュ？",
      "ai": "今の100万円と5年後の100万円では時間価値とリスクが違うピヨ。将来のキャッシュフローを資本コストで現在価値へ割り引き、初期投資を差し引いてプラスかどうかを測るのがNPVピヨ。"
    },
    "birdEyeTakeaway": "NPV（正味現在価値）はお金の時間価値とリスクを割引率で織り込み、投資案件が生み出す純粋な経済価値の増分を金額で直接評価する設備投資判断の基準指標。",
    "practicalPoints": [
      "会計上の利益ではなく、減価償却費や運転資本増減・税効果を踏まえた税引後キャッシュフローで試算する。",
      "割引率（WACCやハードルレート）の設定根拠を明示し、需要や単価が変動した場合の感度分析を必ず併記する。",
      "投資規模が異なる相互排他的な複数案を比較する際は、IRRや回収期間法だけでなくNPVの大きさで最終判断する。"
    ]
  },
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
