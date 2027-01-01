export default {
  "id": "term-063",
  "title": "RPA",
  "category": "data",
  "summary": "RPAを、定型業務自動化、業務標準化、間接業務改善の観点から整理します。",
  "domainId": "data",
  "registeredOn": null,
  "href": "/guides/engineer/rpa",
  "index": {
    "field": "data",
    "theme": "systems",
    "secondary": [],
    "themeTags": [
      "digital",
      "planning"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "ロボティック・プロセス・オートメーション",
      "Robotic Process Automation"
    ]
  },
  "related": [
    {
      "id": "term-042",
      "role": "companion",
      "reason": "業務の流れと例外を整理してから、繰り返しの作業だけを自動化できます。"
    },
    {
      "id": "term-056",
      "role": "companion",
      "reason": "作業の自動化を、仕事全体の見直しのどこに置くか判断できます。"
    },
    {
      "id": "term-059",
      "role": "companion",
      "reason": "自動化の効果を、処理時間や誤りの件数などで確認できます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "RPAを導入すれば、面倒な事務作業はそのまま全部ロボットに覚えさせて自動化できるキュ？",
      "ai": "ムダや例外だらけの業務をそのまま自動化すると、画面変更のたびに止まる『野良ロボット』が増えるピヨ。まず業務の標準化と不要作業の廃止（ECRS）を行ってから、定型反復業務へ絞って適用するのが鉄則ピヨ。"
    },
    "birdEyeTakeaway": "RPA（ロボティック・プロセス・オートメーション）は人がPC上で行うルール明確な定型入力・転記・照合業務をソフトウェアロボットで自動化し、省力化と転記ミス防止を図る手段。",
    "practicalPoints": [
      "自動化に着手する前に業務を棚卸しし、不要作業の排除・入力様式の統一・APIやEDI連携で解決できる箇所を切り分ける。",
      "画面レイアウト変更や例外データで停止した際のエラー通知・手動代替手順・保守担当者を運用ルールとして必ず決める。",
      "部門ごとに無秩序にロボットを増やさないよう、台帳管理・権限管理・効果測定（削減時間と保守工数）のガバナンスを敷く。"
    ]
  },
  "quiz": {
    "question": "RPAの最初の対象として向くものは？",
    "choices": [
      "手順と入力形式がそろった転記作業",
      "例外ごとの交渉や解釈",
      "ルールが未定の設計審査"
    ],
    "answerIndex": 0,
    "explanation": "定型手順が強みなので、例外条件と運用を整えてから自動化します。"
  }
};
