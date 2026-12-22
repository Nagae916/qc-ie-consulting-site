export default {
  "id": "stratification",
  "title": "層別",
  "href": "/guides/engineer/stratification",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [
    "design-qa"
  ],
  "registeredOn": "2026-12-22",
  "number": 396,
  "summary": "層別（そうべつ）は、集めたデータを機械別・作業者別・材料ロット別・時間帯別などの共通属性でグループ分けし、全体集計では埋もれてしまう傾向や原因の違いを浮かび上がらせる手法です。",
  "unified_group": "記述統計・QC七つ道具",
  "index": {
    "field": "data",
    "theme": "methods",
    "secondary": [],
    "themeTags": [
      "methods"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Stratification"
    ]
  },
  "related": [
    {
      "id": "term-052",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "histogram",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "scatter-diagram",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "simpsons-paradox",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "不良データやばらつきを4M（人・機械・材料・方法）などの軸で層別すると、異常の偏りが見える。",
      "ヒストグラムや散布図、管理図と組み合わせることで、双峰型や特定設備のズレを即座に特定できる。",
      "データを取る段階から層別できるように記録項目を設計しておくことが実務上のカギ。"
    ],
    "dialogue": {
      "kyu": "データ全体をまとめて平均を出したほうが、全体像がわかって正確じゃないのかキュ？",
      "ai": "全体平均だけでは異なる機械やロットの特徴が混ざって打ち消し合ってしまうピヨ！属性ごとに層別してみることで、本当に異常が起きている箇所がクッキリ浮かび上がるピヨ。"
    },
    "birdEyeTakeaway": "層別は混在したデータを属性ごとに切り分け、全体平均に隠れた原因や工程差を可視化するデータ分析の第一歩。",
    "certifications": [
      {
        "certId": "qc-kentei"
      },
      {
        "certId": "toukei-2"
      }
    ]
  },
  "quiz": {
    "question": "品質管理でデータを「層別」する主な目的として、最も適切なものはどれか？",
    "choices": [
      "設備・作業者・ロットなどの条件別にデータを分け、全体集計では見えない原因や差を浮かび上がらせること",
      "都合の悪い異常値だけを勝手に除外して、平均値を目標値へ近づけること",
      "すべての工程のデータを一つに混ぜ合わせ、管理の手間を減らすこと"
    ],
    "explanation": "層別は条件別の違いを明らかにし、ばらつきや不良の真因を特定するための基本手法です。",
    "answerIndex": 0
  }
};
