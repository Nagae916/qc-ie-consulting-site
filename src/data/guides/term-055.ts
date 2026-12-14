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
