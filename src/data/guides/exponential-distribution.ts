export default {
  "id": "exponential-distribution",
  "title": "指数分布",
  "href": "/guides/engineer/exponential-distribution",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [
    "design-qa"
  ],
  "registeredOn": "2026-12-26",
  "number": 403,
  "summary": "指数分布は、ポアソン過程に従ってランダムに発生する事象の「次の発生までの待ち時間」や、故障率が一定の偶発故障期における「故障までの時間（寿命）」を表す連続確率分布です。",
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
      "Exponential Distribution"
    ]
  },
  "related": [
    {
      "id": "poisson-distribution",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "failure-rate",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "weibull-distribution",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-012",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "これまでどれだけ長く動いていたかが今後の故障確率に影響しない「無記憶性」という特徴を持つ。",
      "偶発故障期（バスタブ曲線の底）の電子部品やシステムでは、平均故障時間（MTTF）は故障率の逆数と一致する。",
      "摩耗故障のように経年劣化で故障率が上がる場合は指数分布ではなくワイブル分布を用いる。"
    ],
    "dialogue": {
      "kyu": "故障までの時間を表す指数分布って、古くなった機械の摩耗故障にもそのまま使えるキュ？",
      "ai": "指数分布は『故障率がずっと一定の偶発故障』専用ピヨ！年数が経つほど壊れやすくなる摩耗故障には合わないから、劣化が進む設備にはワイブル分布を使い分けるのが鉄則ピヨ。"
    },
    "birdEyeTakeaway": "指数分布は故障率一定の偶発故障やランダム到着の間隔を表し、無記憶性とMTTF＝故障率の逆数という関係が特徴。",
    "certifications": [
      {
        "certId": "toukei-2"
      },
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "信頼性工学において指数分布が適合する故障のタイプとして、最も適切なものはどれか？",
    "choices": [
      "時間経過にかかわらず故障率が一定でランダムに発生する偶発故障期",
      "部品の摩耗や疲労によって使用時間が長くなるほど故障率が急上昇する摩耗故障期",
      "すべての製品が製造からちょうど同じ時刻に一斉に故障する決定論的な寿命"
    ],
    "explanation": "指数分布は無記憶性を持ち、故障率が時間によらず一定の偶発故障期（バスタブ曲線の平坦部）に適合します。",
    "answerIndex": 0
  }
};
