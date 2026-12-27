export default {
  "id": "series-reliability",
  "title": "直列システムの信頼度",
  "href": "/guides/qc/series-reliability",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [
    "data"
  ],
  "registeredOn": "2026-12-26",
  "number": 121,
  "summary": "直列システムの信頼度は、構成要素のどれか1つでも故障するとシステム全体が停止する構造の信頼度であり、各要素の信頼度をすべて掛け合わせて算出されます。",
  "unified_group": "信頼性・安全設計・FMEA/FTA",
  "index": {
    "field": "quality",
    "theme": "reliability",
    "secondary": [],
    "themeTags": [
      "risk"
    ],
    "processTags": [
      "design",
      "service"
    ],
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Series System Reliability"
    ]
  },
  "related": [
    {
      "id": "term-009",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "redundancy-design",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-075",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-012",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "要素が増えるほど掛け算によって全体の信頼度は低下し、最も信頼度が低い要素（弱点）よりさらに低くなる。",
      "部品点数の削減（シンプル化）と、最も故障しやすいボトルネック部品の信頼性向上または冗長化が改善の鉄則。",
      "並列システム（冗長設計）と対比し、信頼性ブロック図（RBD）でシステム全体の弱点を可視化する。"
    ],
    "dialogue": {
      "kyu": "信頼度90%の部品を5個直列につないだら、システム全体の信頼度も90%のままだよねキュ？",
      "ai": "直列はどれか1個でも壊れたら全体が止まるから、掛け算でどんどん下がってしまうピヨ！部品点数を減らすか、弱い部品を二重化（並列）して全体の信頼度を守るのが設計の要ピヨ。"
    },
    "birdEyeTakeaway": "直列システムは各要素の信頼度の積で決まるため、部品点数削減と最も弱い要素の補強・冗長化が信頼性設計の基本。",
    "certifications": [
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "複数の要素が直列に構成されたシステムの信頼度を高めるための考え方として、最も適切なものはどれか？",
    "choices": [
      "不要な部品点数を削減しつつ、特に故障しやすい弱い要素の信頼性向上や並列化を優先する",
      "直列に並べる部品点数を増やせば増やすほど、システム全体の信頼度は自動的に上昇する",
      "最も信頼度が高い部品だけをさらに強化すれば、他の弱い部品が故障してもシステムは停止しない"
    ],
    "explanation": "直列システムでは1要素の故障が全体停止を招くため、構成要素の削減と弱点要素の強化・冗長化が最も効果的です。",
    "answerIndex": 0
  }
};
