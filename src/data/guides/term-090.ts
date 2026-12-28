export default {
  "id": "term-090",
  "title": "データ品質",
  "category": "data",
  "summary": "データ品質は、意思決定やAI・統計分析に用いるデータが「正確性・完全性・一貫性・適時性・妥当性」などの要件をどれだけ満たしているかを表す度合いです。",
  "domainId": "data",
  "registeredOn": null,
  "href": "/guides/engineer/data-quality",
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
    "aliases": [
      "Data Quality"
    ]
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
    "question": "現場のデータ活用においてデータ品質を継続的に高めるアプローチとして、最も適切なものはどれか？",
    "choices": [
      "入力規則の統一やマスタ整備、入力時の自動チェックを導入し、データの発生源から欠損や不整合を防ぐ",
      "データの定義や単位のズレは放置し、分析担当者が毎回勘で数値を書き換えてからグラフを作る",
      "データの正確さよりも件数を増やすことだけを優先し、重複データもそのまま集計に含める"
    ],
    "explanation": "品質管理の「工程で作り込む」考え方と同じく、データ品質も発生源でのルール化と入力チェックが最も効率的です。",
    "answerIndex": 0
  },
  "secondaryDomains": [
    "design-qa",
    "management"
  ],
  "body": {
    "practicalPoints": [
      "入力ミス・欠損値・単位の混在・マスタ不整合が放置されたデータでは、高度な統計手法やAIを使っても誤った結論（ゴミを入れればゴミが出る）しか得られない。",
      "分析のたびに手作業でクレンジングするのではなく、現場の入力ルール統一・コード体系整備・自動バリデーションなど発生源での作り込みが効果的。",
      "データの定義・更新責任者・鮮度基準を業務ルールとして明文化することで、部門横断でも同じ基準で判断できる。"
    ],
    "dialogue": {
      "kyu": "とにかく大量のデータを集めてAIに食わせれば、自動で正しい答えが出るんじゃないのかキュ？",
      "ai": "欠損だらけだったり部門ごとに定義がバラバラなデータでは、AIも間違った判断をしてしまうピヨ。まずはデータ品質を整えて「信じられる土台」を作ることが、データ活用の一番の近道ピヨ。"
    },
    "birdEyeTakeaway": "データ品質は正確性・完全性・一貫性・適時性を発生源から作り込み、分析やAIの信頼性を支える土台。",
    "certifications": [
      {
        "certId": "pe-ie"
      },
      {
        "certId": "qc-kentei"
      }
    ],
    "skillTree": [
      {
        "id": "term-059",
        "role": "prerequisite"
      },
      {
        "id": "descriptive-vs-inferential",
        "role": "companion"
      },
      {
        "id": "term-005",
        "role": "companion"
      },
      {
        "id": "term-007",
        "role": "next"
      }
    ]
  }
};
