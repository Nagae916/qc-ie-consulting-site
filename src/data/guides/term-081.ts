export default {
  "id": "term-081",
  "title": "LCA",
  "featuredOnMap": true,
  "category": "csr",
  "summary": "LCAを、製品ライフサイクル全体の環境負荷評価、脱炭素、調達・設計判断の観点から整理します。",
  "domainId": "csr",
  "registeredOn": null,
  "href": "/guides/engineer/lca",
  "index": {
    "field": "production",
    "theme": "economics",
    "secondary": [
      "data"
    ],
    "themeTags": [
      "sustainability",
      "methods"
    ],
    "processTags": [
      "plan",
      "design",
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "応用",
    "aliases": [
      "ライフサイクルアセスメント",
      "LCA"
    ]
  },
  "related": [
    {
      "id": "term-082",
      "role": "companion",
      "reason": "ライフサイクルのどこでエネルギーを使っているかを、生産量などの単位にそろえて見られます。"
    },
    {
      "id": "term-083",
      "role": "companion",
      "reason": "排出を削減する工程を、製品のライフサイクル全体の負荷から選べます。"
    },
    {
      "id": "term-099",
      "role": "companion",
      "reason": "工程ごとの環境負荷を、最適化の目的や制約として扱う条件を考えられます。"
    },
    {
      "id": "term-080",
      "role": "companion",
      "reason": "製品寿命にわたる影響を、環境負荷と費用の異なる二つの尺度で比較できます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "工場の電気代とCO2さえ減らせば、環境にやさしい製品になったと言えるキュ？",
      "ai": "製造段階だけ減っても、原材料採掘や輸送・使用時・廃棄時の排出が増えていたら全体では逆効果になり得るピヨ。ゆりかごから墓場までの全工程で環境負荷を定量評価するのがLCAピヨ。"
    },
    "birdEyeTakeaway": "LCA（ライフサイクルアセスメント）は原料調達・製造・輸送・使用・廃棄・リサイクルに至る製品の一生の環境負荷を定量算定し、工程間の負荷移転（トレードオフ）を防ぐ評価手法。",
    "practicalPoints": [
      "評価対象の範囲（バウンダリ）と機能単位を明確に定義し、比較条件の整合性を確保する。",
      "全工程の算定結果から環境負荷が集中する『ホットスポット』を特定し、削減効果の大きい工程へ対策を集中する。",
      "自社データ（一次データ）の収集を進め、顧客からのCFP（カーボンフットプリント）開示要請へ正確に対応できる体制を整える。"
    ]
  },
  "quiz": {
    "question": "製品同士のLCAを比べる前に、まずそろえるものは？",
    "choices": [
      "評価する機能の単位と、評価範囲",
      "製品名の長さ",
      "工場での価格だけ"
    ],
    "answerIndex": 0,
    "explanation": "機能単位と範囲がそろわなければ、環境負荷の差を公平に比べられません。"
  }
};
