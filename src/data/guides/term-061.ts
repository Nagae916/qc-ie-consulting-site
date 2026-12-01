export default {
  "id": "term-061",
  "title": "RFID",
  "category": "data",
  "summary": "RFIDを、個体識別、在庫精度、物流追跡、トレーサビリティの観点から整理します。",
  "domainId": "logistics",
  "registeredOn": null,
  "href": "/guides/engineer/rfid",
  "index": {
    "field": "data",
    "theme": "systems",
    "secondary": [
      "production"
    ],
    "themeTags": [
      "digital",
      "logistics",
      "qms"
    ],
    "processTags": [
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "無線周波数識別",
      "Radio Frequency Identification"
    ]
  },
  "related": [
    {
      "id": "term-030",
      "role": "companion",
      "reason": "タグが読み取った識別情報を倉庫の入出庫実績につなげられます。"
    },
    {
      "id": "term-031",
      "role": "companion",
      "reason": "積み込んだ現物を識別できれば、計画と実積載の違いを調べられます。"
    },
    {
      "id": "term-033",
      "role": "companion",
      "reason": "容器やパレットに識別を付けると、荷役単位と中身の記録を対応づけられます。"
    }
  ],
  "quiz": {
    "question": "バーコードと異なり、RFIDで電波によって行うことは？",
    "choices": [
      "タグだけで在庫数を自動的に計算する",
      "タグの識別情報を読み取る",
      "対象品の設計寸法を自動で測る"
    ],
    "answerIndex": 1,
    "explanation": "RFIDは識別の手段であり、読み取り結果と在庫の判断には対応する記録が要ります。"
  }
};
