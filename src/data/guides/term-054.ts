export default {
  "id": "term-054",
  "title": "工程能力",
  "category": "quality",
  "summary": "工程能力を、規格を満たす能力、Cp/Cpk、ばらつき管理、品質改善の観点から整理します。",
  "domainId": "data",
  "secondaryDomains": ["design-qa", "production"],
  "registeredOn": null,
  "href": "/guides/engineer/process-capability",
  "index": {
    "field": "quality",
    "theme": "process",
    "secondary": [
      "production",
      "data"
    ],
    "themeTags": [
      "methods"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-007",
      "role": "companion",
      "reason": "工程が管理された後、今のばらつきで規格を満たせるか判断できます。"
    },
    {
      "id": "term-008",
      "role": "companion",
      "reason": "管理図で工程の安定を確かめてから、規格に対する能力を評価できます。"
    },
    {
      "id": "term-052",
      "role": "companion",
      "reason": "ばらつきの分布を図で見て、工程能力の数値だけでは隠れる偏りを調べられます。"
    },
    {
      "id": "term-055",
      "role": "companion",
      "reason": "条件を変えた実験で原因を絞り、改善した工程が仕様に対して安定しているか確かめられます。"
    }
  ],
  "quiz": {
    "question": "工程能力指数を継続的な判断に使う前に、確認したいことは？",
    "choices": [
      "工程が安定し、測定と規格の条件が合っていること",
      "直近の平均が目標値に近いことだけ",
      "規格の上側だけを無視できること"
    ],
    "answerIndex": 0,
    "explanation": "指数を解釈するには、まず工程の変動と測定・規格の条件を確認します。"
  }
};
