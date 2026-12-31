export default {
  "id": "term-070",
  "title": "エンジニアリングチェーン",
  "category": "production",
  "summary": "エンジニアリングチェーンを、設計から製造までの情報連携、品質作り込み、開発リードタイム短縮の観点から整理します。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/engineer/engineering-chain",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning",
      "digital",
      "qms"
    ],
    "processTags": [
      "plan",
      "design",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-069",
      "role": "companion",
      "reason": "製品情報の版を管理すると、設計から生産へ何を引き渡すか明確になります。"
    },
    {
      "id": "term-071",
      "role": "companion",
      "reason": "設計意図を、工程の順序や加工・検査条件へ引き渡すところまで見えます。"
    },
    {
      "id": "term-072",
      "role": "companion",
      "reason": "作りにくさを設計へ戻すには、設計と生産準備のやり取りが重要です。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "サプライチェーンとエンジニアリングチェーンって、呼び方が違うだけで同じ範囲キュ？",
      "ai": "サプライチェーンが『モノの調達・生産・物流』の流れなのに対し、エンジニアリングチェーンは『企画→設計→工程設計→製造→保守』という技術・設計情報の連鎖ピヨ。両者をつなぐことで強いモノづくりになるピヨ。"
    },
    "birdEyeTakeaway": "エンジニアリングチェーン（ECM）は商品企画・設計・生産準備・製造・アフターサービスをつなぐ技術情報の連鎖であり、開発初期から後工程と市場知見を還流させる枠組み。",
    "practicalPoints": [
      "企画・設計段階から製造・品質・保守部門が参画するフロントローディングで、量産立ち上げ後の手戻りを防ぐ。",
      "BOM・BoP・検査規格・サービス履歴をデータ連携させ、市場の故障知見を次世代設計へ素早くフィードバックする。",
      "サプライチェーン（SCM）と同期を取り、設計変更や新製品投入のタイミングを調達・生産計画と連動させる。"
    ]
  },
  "quiz": {
    "question": "エンジニアリングチェーンで設計と製造をつなぐ情報は？",
    "choices": [
      "出荷台数だけ",
      "要求、図面、部品構成、工程条件と変更履歴",
      "生産設備の購入金額だけ"
    ],
    "answerIndex": 1,
    "explanation": "開発と生産準備の間で情報を引き渡し、設計意図と製造条件をそろえます。"
  }
};
