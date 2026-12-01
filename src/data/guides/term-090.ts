export default {
  "id": "term-090",
  "title": "データ品質",
  "category": "data",
  "summary": "判断に使うデータの正確さ、完全性、一貫性を確かめる。",
  "domainId": "data",
  "registeredOn": null,
  "href": "/guides/engineer/data-driven#data-quality",
  "index": {
    "field": "data",
    "theme": "systems",
    "secondary": [
      "quality"
    ],
    "themeTags": [
      "digital",
      "methods",
      "qms"
    ],
    "processTags": [
      "plan",
      "design",
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-017",
      "role": "companion",
      "reason": "欠測や測定の定義が違うと、検定結果の意味まで変わることが分かります。"
    },
    {
      "id": "term-055",
      "role": "companion",
      "reason": "要因の記録や計測条件をそろえ、観測ミスを効果と取り違えないようにできます。"
    },
    {
      "id": "term-076",
      "role": "companion",
      "reason": "外乱に強い設計かを確かめるには、ばらつく条件と測り方の両方を記録します。"
    }
  ],
  "quiz": {
    "question": "二つの拠点で同じ「不良率」の値が食い違いました。まず何を見ますか。",
    "choices": [
      "対象、数え方、単位、欠測と更新時刻",
      "見た目の小数桁だけ",
      "入力担当者の役職だけ"
    ],
    "answerIndex": 0,
    "explanation": "データ品質は用途で決まるので、定義や欠測を確かめずに値を比較しません。"
  }
};
