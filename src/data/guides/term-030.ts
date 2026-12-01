export default {
  "id": "term-030",
  "title": "WMS",
  "category": "production",
  "summary": "WMSを、倉庫管理、在庫精度、物流効率化、トレーサビリティの観点から整理します。",
  "domainId": "logistics",
  "registeredOn": null,
  "href": "/guides/engineer/wms",
  "index": {
    "field": "production",
    "theme": "logistics",
    "secondary": [],
    "themeTags": [
      "logistics",
      "digital"
    ],
    "processTags": [
      "ship"
    ],
    "tier": "extended",
    "level": "入門",
    "aliases": [
      "倉庫管理システム",
      "WMS"
    ]
  },
  "related": [
    {
      "id": "term-031",
      "role": "companion",
      "reason": "倉庫で出荷できる荷物と、配車した車に積める荷物を照合できます。"
    },
    {
      "id": "term-033",
      "role": "companion",
      "reason": "パレットの単位で在庫と保管場所を記録すれば、荷役をまとめる効果を追えます。"
    },
    {
      "id": "term-061",
      "role": "companion",
      "reason": "タグが読み取った識別情報を倉庫の入出庫実績につなげられます。"
    },
    {
      "id": "term-028",
      "role": "companion",
      "reason": "サイズなどを区別する品目コードを、倉庫での残数や保管場所の管理に使えます。"
    }
  ],
  "quiz": {
    "question": "WMSで直接扱う作業はどれですか。",
    "choices": [
      "倉庫での入庫・保管場所・ピッキング",
      "車両の配送ルートだけ",
      "製品の設計変更だけ"
    ],
    "answerIndex": 0,
    "explanation": "WMSは倉庫内の在庫と入出庫作業を支えます。"
  }
};
