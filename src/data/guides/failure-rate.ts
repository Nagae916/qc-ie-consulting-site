export default {
  "id": "failure-rate",
  "title": "故障率（λ）",
  "href": "/guides/qc/failure-rate",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [],
  "registeredOn": "2026-12-22",
  "number": 119,
  "summary": "故障率（λ）は、ある時点まで正常に動作していた製品や設備が、続く単位時間あたりに故障する割合（瞬間故障率）を表す信頼性の基本指標です。",
  "unified_group": "信頼性・安全設計・FMEA/FTA",
  "index": {
    "field": "quality",
    "theme": "reliability",
    "secondary": [],
    "themeTags": [
      "risk",
      "methods"
    ],
    "processTags": [
      "design",
      "service"
    ],
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Failure Rate"
    ]
  },
  "related": [
    {
      "id": "term-009",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "bathtub-curve",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-012",
      "role": "next",
      "reason": "発展"
    }
  ],
  "body": {
    "practicalPoints": [
      "偶発故障期では故障率が一定とみなせるため、寿命は指数分布に従い、平均故障間隔（MTBF）は故障率の逆数になる。",
      "摩耗故障期では時間とともに故障率が増加し、ワイブル分布などで柔軟にモデル化される。",
      "単なる「故障件数」ではなく「稼働している母数と稼働時間あたり」で評価する点が重要。"
    ],
    "dialogue": {
      "kyu": "故障が10件起きた設備Aと、5件起きた設備Bなら、必ず設備Bのほうが信頼性が高いキュ？",
      "ai": "件数だけでは不十分で、台数と総稼働時間をあわせて『単位時間あたりの故障率』で比べる必要があるピヨ！稼働時間が10倍違えば評価は逆転するピヨ。"
    },
    "birdEyeTakeaway": "故障率は稼働中の母数と時間あたりの故障ペースを測る指標であり、一定なら逆数がMTBFとなる。",
    "certifications": [
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "偶発故障期（故障率一定）における故障率と平均故障間隔（MTBF）の関係として、最も適切なものはどれか？",
    "choices": [
      "故障率が小さいほど平均故障間隔は長くなり、互いに逆数の関係にある",
      "故障率が大きくなるほど平均故障間隔も比例して長くなる",
      "故障率と平均故障間隔には数学的な関係がなく、別々に扱う"
    ],
    "explanation": "故障率一定の指数分布モデルでは、故障率が低いほどMTBFは長くなる（逆数関係）という基本性質があります。",
    "answerIndex": 0
  }
};
