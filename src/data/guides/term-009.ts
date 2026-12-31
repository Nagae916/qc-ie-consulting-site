export default {
  "id": "term-009",
  "title": "信頼性",
  "category": "quality",
  "summary": "MTBF・MTTR・MTTF・アベイラビリティを理解し、保全と品質改善に活かすための基礎ガイド",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/qc/reliability",
  "index": {
    "field": "quality",
    "theme": "reliability",
    "secondary": [
      "data"
    ],
    "themeTags": [
      "methods",
      "qms"
    ],
    "processTags": [
      "design",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-014",
      "role": "companion",
      "reason": "点検で観察する場所を、設備が機能を失いやすいところから決められます。"
    },
    {
      "id": "term-045",
      "role": "companion",
      "reason": "同じ点検・作業条件を守ることで、故障の記録を条件の違いと区別できます。"
    },
    {
      "id": "term-046",
      "role": "companion",
      "reason": "部材や使い方を変えたとき、故障の起こり方が変わらないか確かめられます。"
    },
    {
      "id": "term-011",
      "role": "companion",
      "reason": "故障までの平均時間と、指定条件・期間で故障せず機能する度合いの違いが分かります。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "出荷検査で100%良品なら、その製品は信頼性が高いって言っていいキュ？",
      "ai": "出荷時の良否は『初期品質』の話ピヨ。実際に顧客が使っている環境で、意図した期間ずっと故障せずに機能を果たし続けられる『時間軸の品質』が信頼性ピヨ。"
    },
    "birdEyeTakeaway": "信頼性は製品やシステムが規定の条件と期間のもとで意図した機能を維持する能力であり、初期品質に『時間軸と使用環境』を加えた品質保証の中核。",
    "practicalPoints": [
      "設計段階でFMEA・FTAや加速寿命試験を実施し、市場で起こり得る故障モードと寿命分布を事前に把握する。",
      "故障率の推移（バスタブ曲線）を踏まえ、初期故障はスクリーニング、摩耗故障は予防保全や交換周期設計で対策する。",
      "使用環境（温度・振動・負荷条件）と保証期間の前提を明文化し、顧客の想定外使用による早期劣化を防ぐ。"
    ]
  },
  "quiz": {
    "question": "設備の信頼性を比べるとき、何をそろえる必要がありますか。",
    "choices": [
      "必要な機能、使用条件、観察時間",
      "設備の色だけ",
      "補修費の合計だけ"
    ],
    "answerIndex": 0,
    "explanation": "故障せず機能を果たすかは、どんな条件でどの期間使うかによって変わります。"
  }
};
