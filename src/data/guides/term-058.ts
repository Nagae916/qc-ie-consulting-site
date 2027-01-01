export default {
  "id": "term-058",
  "title": "MES",
  "category": "data",
  "summary": "MESを、製造実行、現場データ、トレーサビリティ、品質管理の観点から整理します。",
  "domainId": "data",
  "registeredOn": null,
  "href": "/guides/engineer/mes",
  "index": {
    "field": "data",
    "theme": "systems",
    "secondary": [
      "production"
    ],
    "themeTags": [
      "digital",
      "planning"
    ],
    "processTags": [
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "製造実行システム",
      "Manufacturing Execution System",
      "MES"
    ]
  },
  "related": [
    {
      "id": "term-053",
      "role": "companion",
      "reason": "言語情報を整理して現場の困りごとを見つけ、MESで記録する対象を決められます。"
    },
    {
      "id": "term-062",
      "role": "companion",
      "reason": "現場で集めた実績があると、仮想モデルを設備の挙動と照合できます。"
    },
    {
      "id": "term-100",
      "role": "companion",
      "reason": "工程の実績を返すと、遅れや能力不足に合わせて計画を見直せます。"
    },
    {
      "id": "term-041",
      "role": "companion",
      "reason": "製造実績から品質指標を出す際、対象と数え方をそろえる必要が分かります。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "工場にはERPもPLCもあるんだから、その間にMESまで挟む意味はあるキュ？",
      "ai": "ERPは『何をいつまでに何個作るか』の計画系、PLCは機械の制御系で、その間にある『今どの工程で誰がどのロットを作り、品質や稼働がどうなっているか』をつなぐ現場の司令塔がMESピヨ。"
    },
    "birdEyeTakeaway": "MES（製造実行システム）は上位の計画系（ERP）と下位の設備制御系（PLC/SCADA）を橋渡しし、作業指示・実績収集・品質検査・トレーサビリティをリアルタイム統制する製造現場の中枢。",
    "practicalPoints": [
      "紙の日報や事後入力をなくし、設備・バーコード・計測器から加工条件・稼働状態・検査実績を自動収集して現場負荷を下げる。",
      "作業手順の表示や部品照合（ポカヨケ）を工程インターロックと組み合わせ、誤組や未検査品の後工程流出を仕組みで防ぐ。",
      "収集した進捗・歩留まり・設備停止データをERPやAPSへフィードバックし、原価精度と再スケジューリングの即応性を高める。"
    ]
  },
  "quiz": {
    "question": "作業指示と実際に使った原料ロットを工程で結び付けるのに向くシステムは？",
    "choices": [
      "CADだけ",
      "MES",
      "経費精算だけのシステム"
    ],
    "answerIndex": 1,
    "explanation": "MESは製造指示と現場の進捗・実績をつなぎます。"
  }
};
