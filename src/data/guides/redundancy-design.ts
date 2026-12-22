export default {
  "id": "redundancy-design",
  "title": "冗長設計（並列システム）",
  "href": "/guides/qc/redundancy-design",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [],
  "registeredOn": "2026-12-22",
  "number": 120,
  "summary": "冗長設計（並列システム）は、重要部品や系統をあらかじめ二重化・多重化しておくことで、1系統が故障してもシステム全体の機能停止を防ぐ信頼性設計手法です。",
  "unified_group": "信頼性・安全設計・FMEA/FTA",
  "index": {
    "field": "quality",
    "theme": "reliability",
    "secondary": [],
    "themeTags": [
      "risk"
    ],
    "processTags": [
      "design"
    ],
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Redundancy Design"
    ]
  },
  "related": [
    {
      "id": "term-009",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "fail-safe",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-013",
      "role": "next",
      "reason": "発展"
    }
  ],
  "body": {
    "practicalPoints": [
      "並列化によりシステム全体の不信頼度（同時故障確率）を劇的に下げられる。",
      "常時同時稼働する「並列冗長」と、異常時に切り替える「待機冗長」を使い分ける。",
      "コスト・重量・設置スペースの増加と、共通原因故障（電源喪失など）への配慮があわせて必要。"
    ],
    "dialogue": {
      "kyu": "部品を2個並列につなげば、どんなトラブルが起きても絶対に止まらなくなるキュ？",
      "ai": "並列化は単体故障に強いけど、停電や落雷のように2系統を同時に落とす『共通原因故障』にもあわせて備える必要があるピヨ。コストとのバランスも設計の見せどころピヨ。"
    },
    "birdEyeTakeaway": "冗長設計は系統の多重化で同時故障確率を劇的に下げるが、コスト増と共通原因故障への配慮をあわせて設計する。",
    "certifications": [
      {
        "certId": "qc-kentei"
      },
      {
        "certId": "pe-ie"
      }
    ]
  },
  "quiz": {
    "question": "冗長設計（並列システム）を導入する際の設計上の注意点として、最も適切なものはどれか？",
    "choices": [
      "単体故障への耐性を高めつつ、複数系統が同時に止まる共通原因故障やコスト増もあわせて検討する",
      "並列化すれば部品の品質管理は不要になるため、単体信頼度の低い部品を無条件に選ぶ",
      "直列システムと比べて部品数が減るため、必ず製造コストが下がる"
    ],
    "explanation": "冗長設計は信頼度を大きく高めますが、共通原因故障の排除とコスト・重量のバランス検討が不可欠です。",
    "answerIndex": 0
  }
};
