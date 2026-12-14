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
