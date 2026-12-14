export default {
  "id": "term-017",
  "title": "仮説検定",
  "featuredOnMap": true,
  "category": "data",
  "summary": "差や関係が偶然で説明できるか判断する",
  "domainId": "data",
  "registeredOn": null,
  "href": "/guides/stat/hypothesis-testing",
  "relatedNotes": [{
    "title": "【QC検定】「検定と推定」の基礎を完全攻略！統計検定の例題で学ぶ実践講座",
    "description": "例題と解説ファイルで統計手法を実践的に固める有料講座（note）",
    "url": "/n/na308f7f6cbf9"
  }],
  "index": {
    "field": "data",
    "theme": "methods",
    "secondary": [
      "quality"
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
      "id": "term-055",
      "role": "companion",
      "reason": "実験を計画して集めたデータで、見かけの差と偶然の変動を区別できます。"
    },
    {
      "id": "term-076",
      "role": "companion",
      "reason": "頑健な条件と従来条件を比べるとき、何の指標で差を検討するか決められます。"
    },
    {
      "id": "term-090",
      "role": "companion",
      "reason": "欠測や測定の定義が違うと、検定結果の意味まで変わることが分かります。"
    }
  ],
  "quiz": {
    "question": "有意水準5%でp値が0.03でした。決めていた判定はどれですか。",
    "choices": [
      "帰無仮説が正しい確率を3%とする",
      "差が実務上も大きいと断定する",
      "帰無仮説を棄却する"
    ],
    "answerIndex": 2,
    "explanation": "p値は帰無仮説が正しい確率ではなく、有意水準との比較で判定します。"
  }
};
