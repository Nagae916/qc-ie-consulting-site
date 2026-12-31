export default {
  "id": "term-080",
  "title": "LCC",
  "category": "production",
  "summary": "LCCを、ライフサイクル全体のコスト、設備投資、保全、環境対応の観点から整理します。",
  "domainId": "management",
  "registeredOn": null,
  "href": "/guides/engineer/lcc",
  "index": {
    "field": "production",
    "theme": "economics",
    "secondary": [],
    "themeTags": [
      "economics",
      "sustainability"
    ],
    "processTags": [
      "plan",
      "design",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "ライフサイクルコスト"
    ]
  },
  "related": [
    {
      "id": "term-077",
      "role": "companion",
      "reason": "購入費だけを下げず、保全や交換まで含めて機能を満たす手段を選べます。"
    },
    {
      "id": "term-078",
      "role": "companion",
      "reason": "製造時の原価と、運転・保全など使用後に発生する費用を分けて見られます。"
    },
    {
      "id": "term-079",
      "role": "companion",
      "reason": "使用期間の費用や回収額を、発生する時点も考慮して投資案で比較できます。"
    },
    {
      "id": "term-081",
      "role": "companion",
      "reason": "製品寿命にわたる影響を、環境負荷と費用の異なる二つの尺度で比較できます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "新しい設備を買うときは、見積書の購入価格が一番安いメーカーを選べばお得キュ？",
      "ai": "購入費は氷山の一角ピヨ。稼働中の電力費・消耗品・保守点検費・停止損失・最終的な廃棄費まで含めた生涯総コスト（LCC）で見ないと、かえって高くつくことが多いピヨ。"
    },
    "birdEyeTakeaway": "LCC（ライフサイクルコスト）は企画・導入から運用・保全・更新・廃棄に至る生涯総費用を評価する考え方であり、初期費用の安さに偏った設備・設計判断を防ぐ。",
    "practicalPoints": [
      "初期投資（イニシャルコスト）と運用・電力・保全・廃棄費（ランニングコスト）を同じ期間軸で比較表にまとめる。",
      "故障によるライン停止損失や予備品在庫コストも運用費に含め、信頼性・保全性の高い設備の価値を正当に評価する。",
      "省エネ設備や長寿命部品の導入判断では、LCC試算とあわせて現在価値換算（NPV）やCO2削減効果も確認する。"
    ]
  },
  "quiz": {
    "question": "設備Aの購入費は安いのにLCCが高いとすれば、確認すべき費用は？",
    "choices": [
      "購入時に付けた管理番号",
      "初日の生産量だけ",
      "運転、保全、廃棄までの費用"
    ],
    "answerIndex": 2,
    "explanation": "LCCは導入時だけでなく、使い終えるまでの費用を通して比較します。"
  }
};
