export default {
  "id": "term-008",
  "title": "管理図",
  "featuredOnMap": true,
  "category": "quality",
  "summary": "管理図を、工程安定性、異常検知、ばらつき管理、品質改善の観点から整理します。",
  "domainId": "data",
  "secondaryDomains": ["design-qa", "production"],
  "registeredOn": null,
  "href": "/guides/engineer/control-chart",
  "index": {
    "field": "quality",
    "theme": "process",
    "secondary": [
      "data"
    ],
    "themeTags": [
      "methods"
    ],
    "processTags": [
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
      "reason": "工程の実績を時系列で置くと、いつもと違う変動が起きた回を見つけられます。"
    },
    {
      "id": "term-052",
      "role": "companion",
      "reason": "時系列の異常を見る管理図と、多い不良を絞るパレート図などを使い分けられます。"
    },
    {
      "id": "term-054",
      "role": "companion",
      "reason": "管理図で工程の安定を確かめてから、規格に対する能力を評価できます。"
    }
  ],
  "quiz": {
    "question": "上側管理限界を初めて超えた測定点を見つけました。まず何をしますか。",
    "choices": [
      "すべての製品を直ちに不合格と判定する",
      "超えた点を消して報告する",
      "その回の材料や設備条件を調べる"
    ],
    "answerIndex": 2,
    "explanation": "管理限界の超過は工程を調べる合図で、製品の規格による合否判定とは別です。"
  }
};
