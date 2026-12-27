export default {
  "id": "accelerated-life-testing",
  "title": "加速寿命試験",
  "href": "/guides/qc/accelerated-life-testing",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [
    "data"
  ],
  "registeredOn": "2026-12-26",
  "number": 125,
  "summary": "加速寿命試験は、温度・電圧・湿度・振動などのストレスを通常使用より厳しく与えて劣化を早め、短期間で製品の寿命や故障率を推定する信頼性試験手法です。",
  "unified_group": "信頼性・安全設計・FMEA/FTA",
  "index": {
    "field": "quality",
    "theme": "reliability",
    "secondary": [],
    "themeTags": [
      "risk"
    ],
    "processTags": [
      "design",
      "service"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Accelerated Life Testing"
    ]
  },
  "related": [
    {
      "id": "bathtub-curve",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "weibull-distribution",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-009",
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
      "10年使う製品を通常条件で10年試験するのは不可能なため、アレニウスモデル等の物理モデルで通常使用時の寿命へ換算する。",
      "ストレスを上げすぎると通常使用では起きない別モードの破壊（融解など）が起きてしまうため、故障メカニズムの一致確認が必須。",
      "開発段階での弱点炙り出し（HALT等）と、量産前の寿命保証（定量推定）で目的を分けて試験条件を設計する。"
    ],
    "dialogue": {
      "kyu": "10年保証の製品なら、とにかく温度をうんと高くして1日で壊れるか試せば寿命がわかるキュ？",
      "ai": "温度を上げすぎて普通は起きない部品の溶け方をしたら、正しい寿命予測にならないピヨ！通常使用と同じ劣化メカニズムのまま早送りできるストレス範囲を選ぶのが加速寿命試験の肝ピヨ。"
    },
    "birdEyeTakeaway": "加速寿命試験は故障メカニズムを変えない範囲で強いストレスを与え、物理モデルで短期間に実使用寿命を推定する。",
    "certifications": [
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "加速寿命試験を計画・実施するうえで、最も注意すべき技術的要件はどれか？",
    "choices": [
      "ストレスを高めても通常使用時と同じ故障メカニズムで劣化が進む範囲に試験条件を設定する",
      "試験時間を一分でも短くするため、材料が溶融・変質する極限温度まで無制限にストレスを上げる",
      "試験結果をそのまま実使用寿命とみなし、加速係数による換算は行わない"
    ],
    "explanation": "故障メカニズムが変わってしまう過剰ストレスでは実使用寿命へ外挿できないため、同一メカニズムの維持が必須です。",
    "answerIndex": 0
  }
};
