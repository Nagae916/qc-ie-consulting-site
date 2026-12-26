export default {
  "id": "t-chi2-f-distributions",
  "title": "t分布・カイ二乗分布・F分布",
  "href": "/guides/engineer/t-chi2-f-distributions",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 405,
  "summary": "t分布・カイ二乗分布・F分布は、正規母集団から得られる標本をもとに「平均の差」「分散の大きさ」「2群の分散比」を検定・推定するための3大標本分布です。",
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
      "t / Chi-Squared / F Distributions"
    ]
  },
  "related": [
    {
      "id": "normal-distribution",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "point-vs-interval-estimation",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "t分布：母分散が未知のときに標本標準偏差を使って母平均の推定や2群の平均差の検定を行う（自由度が増えると標準正規分布へ近づく）。",
      "カイ二乗分布：標本分散の挙動や、クロス集計表の独立性検定・適合度検定に用いる（非負で右に裾が長い）。",
      "F分布：2つの独立な不偏分散の比が従う分布であり、等分散検定や分散分析（ANOVA）・回帰分析の有意性検定の中核となる。"
    ],
    "dialogue": {
      "kyu": "t分布・カイ二乗分布・F分布って名前が似てて、いつどれを使うか頭がごちゃごちゃになるキュ！",
      "ai": "『平均ならt、1つの分散や度数表ならカイ二乗、2つの分散の比（分散分析含む）ならF』と役割で整理すると一瞬で迷わなくなるピヨ！"
    },
    "birdEyeTakeaway": "t分布は平均、カイ二乗分布は単一分散・度数、F分布は2つの分散比の検定・推定を担う推測統計の3本柱。",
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
    "question": "t分布・カイ二乗分布・F分布の主な用途の組み合わせとして、最も適切なものはどれか？",
    "choices": [
      "平均の推定・検定にはt分布、単一の母分散や度数の検定にはカイ二乗分布、二つの分散比の検定にはF分布を用いる",
      "平均の検定にはF分布、分散比の検定にはt分布、連続寸法の単純平均にはカイ二乗分布を用いる",
      "三つの分布はすべて同じ用途であり、自由度に関係なくどれを選んでも同じ結論になる"
    ],
    "explanation": "t分布は母分散未知の平均、カイ二乗分布は分散・適合度・独立性、F分布は2群の分散比やANOVAに用います。",
    "answerIndex": 0
  }
};
