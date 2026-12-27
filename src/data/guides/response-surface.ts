export default {
  "id": "response-surface",
  "title": "応答曲面法（RSM）",
  "href": "/guides/engineer/response-surface",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [
    "design-qa"
  ],
  "registeredOn": "2026-12-27",
  "number": 414,
  "summary": "応答曲面法（RSM）は、複数の連続的な制御因子と品質特性（応答）の関係を曲面モデルで近似し、等高線や勾配を手がかりに最適条件を効率よく探索する実験計画手法です。",
  "unified_group": "推定・検定・実験計画法",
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
      "Response Surface Methodology"
    ]
  },
  "related": [
    {
      "id": "term-055",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "orthogonal-array",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "温度や圧力など連続値の条件最適化において、直線的な影響だけでなく「山や谷（曲率）」を捉えられる。",
      "中心複合計画やボックス・ベーンケン計画などを使い、少ない実験点で二次曲面モデルを当てはめる。",
      "まず直交表などで効く因子を絞り込み、その後の最終チューニングとして応答曲面法を使う二段構えが実務的。"
    ],
    "dialogue": {
      "kyu": "温度を上げれば上げるほど品質が良くなるわけじゃなくて、ちょうどいい『山の頂上』を探したいキュ！",
      "ai": "そんなときこそ応答曲面法（RSM）の出番ピヨ！複数の条件が作る立体的な曲面を描いて、いちばん性能が高くなる山頂（最適条件）や安定して広い尾根を見つけ出せるピヨ。"
    },
    "birdEyeTakeaway": "応答曲面法（RSM）は連続因子の組み合わせが生む曲面の山・谷をモデル化し、最適条件を効率的に探索する最適化手法。",
    "certifications": [
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "応答曲面法（RSM）が特に力を発揮する実務シーンとして、最も適切なものはどれか？",
    "choices": [
      "温度や時間など複数の連続条件が非線形に影響する工程で、性能が最大となる最適条件を探索するとき",
      "製品カタログに掲載する顧客の自由記述コメントを単語ごとに分類するとき",
      "工場内の部品棚のレイアウトを五十音順に並べ替えるとき"
    ],
    "explanation": "応答曲面法は連続因子と特性値の非線形な曲面関係を近似し、最適点や頑健な条件領域を探索するのに適しています。",
    "answerIndex": 0
  }
};
