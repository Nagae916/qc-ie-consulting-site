export default {
  "id": "term-099",
  "title": "線形計画法・MIP",
  "category": "data",
  "summary": "線形計画法と混合整数計画（MIP）を、意思決定変数、目的関数、制約条件、整数条件の関係から整理します。",
  "domainId": "data",
  "secondaryDomains": ["production", "logistics"],
  "registeredOn": null,
  "href": "/guides/engineer/linear-programming",
  "index": {
    "field": "data",
    "theme": "methods",
    "secondary": [
      "production"
    ],
    "themeTags": [
      "digital",
      "planning",
      "economics"
    ],
    "processTags": [
      "plan",
      "design",
      "ship"
    ],
    "tier": "extended",
    "level": "応用",
    "aliases": [
      "MIP",
      "混合整数計画",
      "混合整数計画法",
      "混合整数線形計画"
    ]
  },
  "related": [
    {
      "id": "term-081",
      "role": "companion",
      "reason": "工程ごとの環境負荷を、最適化の目的や制約として扱う条件を考えられます。"
    },
    {
      "id": "term-082",
      "role": "companion",
      "reason": "生産量・電力・設備能力の制約を置き、原単位改善につながる案を比較できます。"
    },
    {
      "id": "term-083",
      "role": "companion",
      "reason": "品質や納期を守る制約のもとで、排出の少ない計画をどう選ぶか考えられます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "工場の生産計画や配送ルートって、Excelで試行錯誤すれば十分最適解が見つかるんじゃないキュ？",
      "ai": "制約条件や品目が増えると手計算では良い組み合わせを探し切れないピヨ。利益最大化やコスト最小化の目的関数と制約条件を数式で定式化し、実数条件の線形計画法や0-1判断を含むMIPで厳密に最適解を求めるのが強みピヨ。"
    },
    "birdEyeTakeaway": "線形計画法（LP）と混合整数計画法（MIP）は資源・能力・納期の制約のもとで目的関数を最大・最小化する数理最適化手法であり、生産配分・拠点配置・配車計画の根拠ある最適解を導く。",
    "practicalPoints": [
      "『何を決定変数にし、何を最大・最小化し、何が絶対制約か』を現場担当者と擦り合わせて数理モデルへ落とし込む。",
      "設備の稼働有無（0-1変数）や車両台数など整数条件が入る場合はMIPを使い、計算時間と実用精度のバランスを取る。",
      "最適解をそのまま鵜呑みにせず、制約を1単位緩めたときの改善幅（潜在価格）や感度分析を確認して現場の意思決定へ活かす。"
    ]
  },
  "quiz": {
    "question": "車両台数を計画するモデルで、台数を整数にしたいときに適するものは？",
    "choices": [
      "台数変数に整数制約を入れた混合整数計画",
      "分数の台数のまま線形計画の解を採用する",
      "制約を入れずに合計だけ計算する"
    ],
    "answerIndex": 0,
    "explanation": "割り切れない台数を避けるため、整数でしか取れない変数をモデルに含めます。"
  }
};
