export default {
  "id": "term-071",
  "title": "BoP",
  "category": "production",
  "summary": "BoPを、製造工程表、工程設計、生産準備、品質作り込みの観点から整理します。",
  "domainId": "production",
  "registeredOn": null,
  "href": "/guides/engineer/bop",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning",
      "digital"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "製造工程表",
      "Bill of Process"
    ]
  },
  "related": [
    {
      "id": "term-069",
      "role": "companion",
      "reason": "図面の改版だけでなく、作業順や工程条件も同じ製品の情報として扱えます。"
    },
    {
      "id": "term-070",
      "role": "companion",
      "reason": "設計意図を、工程の順序や加工・検査条件へ引き渡すところまで見えます。"
    },
    {
      "id": "term-072",
      "role": "companion",
      "reason": "設計を替えたとき、組立順、使う設備、標準作業のどこが変わるか確かめられます。"
    }
  ],
  "quiz": {
    "question": "BOMが製品の部品構成を示すのに対し、BoPが主に示すのは？",
    "choices": [
      "製品の販売先一覧",
      "原料価格の推移",
      "作業の順序、使う設備と工程条件"
    ],
    "answerIndex": 2,
    "explanation": "BoPは何を使うかだけでなく、どのような工程で作るかを記録します。"
  }
};
