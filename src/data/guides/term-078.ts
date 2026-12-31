export default {
  "id": "term-078",
  "title": "原価管理",
  "featuredOnMap": true,
  "category": "production",
  "summary": "原価管理を、コスト構造、改善効果、標準原価、投資判断の観点から整理します。",
  "domainId": "management",
  "secondaryDomains": ["production"],
  "registeredOn": null,
  "href": "/guides/engineer/cost-management",
  "index": {
    "field": "production",
    "theme": "economics",
    "secondary": [],
    "themeTags": [
      "economics",
      "planning"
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
      "id": "term-077",
      "role": "companion",
      "reason": "必要な機能を保った案を選び、材料・工数などの原価の変化を確認できます。"
    },
    {
      "id": "term-079",
      "role": "companion",
      "reason": "原価改善が将来の現金の出入りをどう変えるかと、現在価値での評価をつなげられます。"
    },
    {
      "id": "term-080",
      "role": "companion",
      "reason": "製造時の原価と、運転・保全など使用後に発生する費用を分けて見られます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "原価計算は経理部が決算のためにやっていれば、製造現場は気にしなくていいキュ？",
      "ai": "決算で赤字がわかってからでは手遅れピヨ。目標原価と実際原価の差異（材料歩留まり・工数・段取・稼働率など）をタイムリーに掴み、設計と現場の改善へ直結させるのが原価管理ピヨ。"
    },
    "birdEyeTakeaway": "原価管理は製品企画から製造・販売までの原価を計画（原価企画）・統制（原価維持）・改善（原価改善）の3段階でマネジメントし、継続的な利益創出を支える活動。",
    "practicalPoints": [
      "標準原価と実際原価の差異を『価格差異』と『数量・能率差異』に分解し、購買と製造それぞれの改善対象を特定する。",
      "量産後の原価低減には限界があるため、開発初期の『原価企画』で目標原価を設計仕様へ織り込む。",
      "直接材料費・労務費だけでなく、段取・検査・仕損・在庫保管などの間接費や品質コスト（COQ）も可視化する。"
    ]
  },
  "quiz": {
    "question": "売上は伸びても利益が下がるとき、原価管理で何を調べますか。",
    "choices": [
      "材料、作業、設備の費用がどこで増えたか",
      "売上の総額だけ",
      "出荷伝票の番号順"
    ],
    "answerIndex": 0,
    "explanation": "原価を要因に分けると、どの費用に手を打つかを選べます。"
  }
};
