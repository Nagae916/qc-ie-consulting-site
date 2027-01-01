export default {
  "id": "term-055",
  "title": "実験計画法",
  "category": "data",
  "summary": "実験計画法を、要因効果の効率的評価、品質改善、工程条件最適化の観点から整理します。",
  "domainId": "data",
  "secondaryDomains": ["design-qa"],
  "registeredOn": null,
  "href": "/guides/engineer/design-of-experiments",
  "index": {
    "field": "data",
    "theme": "methods",
    "secondary": [
      "quality"
    ],
    "themeTags": [
      "methods",
      "qms"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "tier": "extended",
    "level": "応用",
    "aliases": []
  },
  "related": [
    {
      "id": "term-017",
      "role": "companion",
      "reason": "実験を計画して集めたデータで、見かけの差と偶然の変動を区別できます。"
    },
    {
      "id": "term-076",
      "role": "companion",
      "reason": "想定するノイズも含めて条件を組むと、安定した設計を比較できます。"
    },
    {
      "id": "term-090",
      "role": "companion",
      "reason": "要因の記録や計測条件をそろえ、観測ミスを効果と取り違えないようにできます。"
    },
    {
      "id": "term-054",
      "role": "companion",
      "reason": "条件を変えた実験で原因を絞り、改善した工程が仕様に対して安定しているか確かめられます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "加工条件を探すときは、温度や圧力を1つずつ順番に変えて試すのが一番確実じゃないキュ？",
      "ai": "1因子ずつ変える方法だと実験回数が膨らむうえ、2つの条件が組み合わさる『交互作用』を見落としやすいピヨ。直交表やフィッシャーの三原則で少ない実験から効率よく最適条件を見極めるのが実験計画法ピヨ。"
    },
    "birdEyeTakeaway": "実験計画法（DOE）は反復・無作為化・局所管理の原則と直交表などを用いて実験誤差を抑えながら、少ない試行回数で要因効果と交互作用を科学的に解明する手法。",
    "practicalPoints": [
      "実験を始める前に目的特性・制御因子・水準範囲・誤差因子を現場と設計で合意し、測り方（測定系）の精度を確認する。",
      "直交表を活用して主効果と重要な交互作用を効率よく評価し、設備の経時変化やロット差を無作為化・ブロック化で切り分ける。",
      "解析で得た最適条件は計算上の推定値にとどめず、必ず確認実験を行って再現性と工程能力を裏づけてから標準化する。"
    ]
  },
  "quiz": {
    "question": "温度と圧力の組み合わせの影響も知りたいとき、適した方法は？",
    "choices": [
      "温度だけを動かし、圧力の効果を推測する",
      "両方の水準を組み合わせた実験を設計する",
      "結果を見た後で都合のよい条件だけ選ぶ"
    ],
    "answerIndex": 1,
    "explanation": "組み合わせを計画すると、各要因の主効果と交互作用を区別して考えられます。"
  }
};
