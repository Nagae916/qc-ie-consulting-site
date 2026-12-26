export default {
  "id": "point-vs-interval-estimation",
  "title": "点推定と区間推定（信頼区間）",
  "href": "/guides/engineer/point-vs-interval-estimation",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 406,
  "summary": "点推定は母集団の平均や比率を「1つの代表値」で見積もる方法、区間推定は標本誤差の幅を見込んで「信頼区間」という範囲で母数を推定する方法です。",
  "unified_group": "推定・検定・実験計画法",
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
      "Point vs Interval Estimation"
    ]
  },
  "related": [
    {
      "id": "central-limit-theorem",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-017",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "点推定だけでは「その数値がどれくらい確からしいか（ブレ幅）」が分からないため、実務では区間推定を併記する。",
      "95%信頼区間は「同じ手順で標本抽出と区間作成を繰り返せば95%の割合で真の母数を含む区間」という意味であり、精度向上にはサンプル数を増やす。",
      "信頼水準を95%から99%へ上げると外れにくくなる一方、区間の幅は広くなる（確実性と絞り込みのトレードオフ）。"
    ],
    "dialogue": {
      "kyu": "アンケートで満足度が72%だったから、全体でもピッタリ72%って報告していいんだキュ？",
      "ai": "標本から出した72%は『点推定』だから、サンプル数によって上下にブレがあるピヨ！『95%信頼区間は68〜76%』のように幅も示す区間推定を添えると、誤った意思決定を防げるピヨ。"
    },
    "birdEyeTakeaway": "点推定は単一の最良見積もり、区間推定は標本誤差の幅を明示する手法であり、両者を併せて判断の確からしさを伝える。",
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
    "question": "点推定に加えて区間推定（信頼区間）を併記して報告する主な利点はどれか？",
    "choices": [
      "標本サイズに伴う推定の不確かさ（誤差の幅）を可視化し、過度な断定や誤判断を防げる",
      "サンプル数が極端に少なくても、推定誤差を完全にゼロにできる",
      "信頼水準を高くするほど、同じサンプル数のまま区間の幅をどんどん狭くできる"
    ],
    "explanation": "区間推定は標本誤差の大きさを範囲として明示でき、サンプル数を増やすことで区間幅を狭めて精度を高められます。",
    "answerIndex": 0
  }
};
