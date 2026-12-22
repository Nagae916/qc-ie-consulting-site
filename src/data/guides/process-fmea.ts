export default {
  "id": "process-fmea",
  "title": "工程FMEA（PFMEA）",
  "href": "/guides/qc/process-fmea",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [
    "production"
  ],
  "registeredOn": "2026-12-22",
  "number": 117,
  "summary": "工程FMEA（PFMEA）は、製造や組立の各工程で発生し得る作業ミスや設備異常による不具合を予測し、量産前に工程設計や管理策を強化する手法です。",
  "unified_group": "信頼性・安全設計・FMEA/FTA",
  "index": {
    "field": "quality",
    "theme": "process",
    "secondary": [],
    "themeTags": [
      "qms",
      "risk"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Process FMEA"
    ]
  },
  "related": [
    {
      "id": "term-074",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "design-fmea",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "poka-yoke",
      "role": "next",
      "reason": "発展"
    }
  ],
  "body": {
    "practicalPoints": [
      "工程フローに沿って、加工・組立・検査ごとの潜在的な不具合モードを洗い出す。",
      "作業者の注意力に頼る対策だけでなく、ポカヨケや条件監視など仕組みで防ぐ対策を優先する。",
      "結果はQC工程表（コントロールプラン）へ反映し、日常管理と連動させる。"
    ],
    "dialogue": {
      "kyu": "設計がしっかりしていれば、工程FMEAは省略してもいいキュ？",
      "ai": "設計図が正しくても、現場では組み間違いや条件ズレが起きるピヨ。工程FMEAでつまずきやすい作業を先に見つけ、ポカヨケや管理項目を仕込んでおくのが大切ピヨ。"
    },
    "birdEyeTakeaway": "工程FMEAは製造工程の潜在不具合を先読みし、ポカヨケやQC工程表へ落とし込んで流出と発生を防ぐ。",
    "certifications": [
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "工程FMEA（PFMEA）の結果を現場の品質保証へ活かす取り組みとして、最も適切なものはどれか？",
    "choices": [
      "洗い出した重要リスクに対してポカヨケや条件監視を設け、QC工程表の管理項目へ反映する",
      "不具合が起きそうな工程では作業者の意識向上のみを徹底し、設備対策は見送る",
      "設計図面の仕様を現場判断で自由に変更できるよう権限を委譲する"
    ],
    "explanation": "PFMEAは仕組みによる予防策を設計し、QC工程表と連動させて継続管理することが要点です。",
    "answerIndex": 0
  }
};
