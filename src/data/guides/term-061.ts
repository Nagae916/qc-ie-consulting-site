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
  "supplement": {
    "dialogue": {
      "kyu": "バーコードとRFIDって、どちらも読み取り用のタグだから大差ないんじゃないキュ？",
      "ai": "バーコードは1つずつ光学的にかざす必要があるけれど、RFIDは電波で箱の中身や複数個を非接触で一括読み取りできるピヨ。棚卸しや入出荷検品の時間を劇的に減らせる一方、タグ単価や電波干渉の設計が要点ピヨ。"
    },
    "birdEyeTakeaway": "RFIDは電波を用いた非接触・一括読み取り技術であり、検品・棚卸し・トレーサビリティの省人化に強い反面、対象物の材質特性と費用対効果の見極めが不可欠。",
    "practicalPoints": [
      "金属や水分は電波を反射・吸収しやすいため、導入前に実物・実梱包の状態で読み取り精度を現場検証する。",
      "使い捨てタグの単価が合わない場合は、通い箱・パレット・治具など繰り返し使える資産管理から導入する。",
      "読み取りゲートやハンディのデータをWMS・MESと直結させ、手作業の照合工程を確実に削減する設計にする。"
    ]
  },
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
