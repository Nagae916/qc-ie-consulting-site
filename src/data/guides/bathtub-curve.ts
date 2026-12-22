export default {
  "id": "bathtub-curve",
  "title": "バスタブ曲線",
  "href": "/guides/qc/bathtub-curve",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [],
  "registeredOn": "2026-12-22",
  "number": 118,
  "summary": "バスタブ曲線は、製品や設備の稼働時間に伴う故障率の推移が、初期故障期（減少）・偶発故障期（一定）・摩耗故障期（増加）の3期間を経て浴槽（バスタブ）の形を描く信頼性モデルです。",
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
      "Bathtub Curve"
    ]
  },
  "related": [
    {
      "id": "term-009",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "failure-rate",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "initial-flow-control",
      "role": "next",
      "reason": "発展"
    }
  ],
  "body": {
    "practicalPoints": [
      "初期故障期は製造バラツキや初期不良が主因であり、スクリーニング（バーンイン）で出荷前に除去する。",
      "偶発故障期は故障率がほぼ一定（指数分布に対応）であり、通常の使用期間に相当する。",
      "摩耗故障期は劣化・疲労で故障率が急増するため、予防保全や定期部品交換で未然に防ぐ。"
    ],
    "dialogue": {
      "kyu": "新品のときが一番壊れにくくて、古くなるにつれてずっと故障が増え続けるんじゃないのかキュ？",
      "ai": "使い始めの『初期故障期』は製造ミスなどが表面化して一時的に故障率が高いピヨ！初期・偶発・摩耗の3つの時期で対策（検査・運用・予防保全）を使い分けるのが大切ピヨ。"
    },
    "birdEyeTakeaway": "バスタブ曲線は初期・偶発・摩耗の3期間で故障原因が異なることを示し、時期に応じた信頼性対策を導く。",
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
    "question": "バスタブ曲線における3つの故障期間と、それぞれに適した対策の組み合わせとして最も適切なものはどれか？",
    "choices": [
      "初期故障期にはスクリーニングを行い、摩耗故障期には予防保全や定期交換で劣化故障を防ぐ",
      "偶発故障期には部品が急速に摩耗するため、毎日すべての部品を新品へ交換する",
      "初期故障期は故障率が最も低い時期なので、出荷前検査を完全に省略する"
    ],
    "explanation": "初期故障はスクリーニング、摩耗故障は予防保全・定期交換で対策するのが信頼性工学の基本です。",
    "answerIndex": 0
  }
};
