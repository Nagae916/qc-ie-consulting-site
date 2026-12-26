export default {
  "id": "weibull-distribution",
  "title": "ワイブル分布（ワイブル確率紙）",
  "href": "/guides/engineer/weibull-distribution",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [
    "design-qa"
  ],
  "registeredOn": "2026-12-26",
  "number": 404,
  "summary": "ワイブル分布は、形状パラメータを変えることで「初期故障・偶発故障・摩耗故障」のすべての故障パターンを柔軟に表現できる、信頼性工学で最も広く使われる寿命分布です。",
  "unified_group": "確率分布・信頼性統計",
  "index": {
    "field": "data",
    "theme": "methods",
    "secondary": [],
    "themeTags": [
      "methods"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Weibull Distribution"
    ]
  },
  "related": [
    {
      "id": "bathtub-curve",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "exponential-distribution",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "accelerated-life-testing",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-009",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "形状パラメータmが1未満なら初期故障型（故障率減少）、1なら偶発故障型（指数分布と一致）、1より大きければ摩耗故障型（故障率増加）を示す。",
      "ワイブル確率紙へ故障時間データをプロットすると、直線の傾きから故障タイプ（m）と寿命の目安を一目で読み取れる。",
      "摩耗故障型であることが分かれば、故障が急増する手前で部品を交換する定期保全（予防保全）の最適周期を設計できる。"
    ],
    "dialogue": {
      "kyu": "機械の部品が『初期不良なのか、ランダム故障なのか、経年劣化なのか』をデータから見分けられるキュ？",
      "ai": "ワイブル分布とワイブル確率紙の出番ピヨ！傾き（形状パラメータm）が1より小さいか、1か、1より大きいかを見るだけで、初期・偶発・摩耗のどれかを判別して保全方針を決められるピヨ。"
    },
    "birdEyeTakeaway": "ワイブル分布は形状パラメータmの値で初期・偶発・摩耗の3故障型を統一的に解析し、予防保全周期や設計改善の根拠を与える。",
    "certifications": [
      {
        "certId": "qc-kentei"
      },
      {
        "certId": "toukei-2"
      }
    ]
  },
  "quiz": {
    "question": "ワイブル分布の形状パラメータを用いた故障解析と保全方針の結びつけとして、最も適切なものはどれか？",
    "choices": [
      "摩耗故障型と判定された場合は、故障率が急増する前の適切な周期で予防交換する定期保全が有効である",
      "初期故障型と判定された場合は、部品を頻繁に新品へ交換し続けるほど故障が減る",
      "偶発故障型と判定された場合は、時間経過で必ず摩耗が進むため短周期の定期交換だけで故障をゼロにできる"
    ],
    "explanation": "摩耗故障型（m>1）では劣化前の予防交換が有効ですが、初期故障型（m<1）では新品交換がかえって初期不良を増やすリスクがあります。",
    "answerIndex": 0
  }
};
