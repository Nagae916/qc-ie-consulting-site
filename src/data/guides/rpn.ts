export default {
  "id": "rpn",
  "title": "危険優先数（RPN）",
  "href": "/guides/qc/rpn",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [
    "data"
  ],
  "registeredOn": "2026-12-22",
  "number": 115,
  "summary": "危険優先数（RPN）は、FMEAで潜在的な故障モードの対策優先度を決めるため、影響度・発生度・検出度の3要素を掛け合わせて算出する評価指標です。",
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
      "Risk Priority Number"
    ]
  },
  "related": [
    {
      "id": "term-074",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-043",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-075",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-015",
      "role": "next",
      "reason": "発展"
    }
  ],
  "body": {
    "practicalPoints": [
      "影響度（致命的か）、発生度（起きやすいか）、検出度（見逃しやすいか）の3軸を点数化して掛け合わせる。",
      "RPNの合計点だけで機械的に順位を決めるのではなく、影響度が極めて高い項目は優先的に対策する。",
      "対策後に再評価し、発生度や検出度がどれだけ改善したかを定量的に追跡する。"
    ],
    "dialogue": {
      "kyu": "RPNが高い項目だけ対策しておけば、安全面は完璧だキュ？",
      "ai": "合計点だけでは不十分で、影響度が最大クラスの項目はRPNが中程度でも優先して対策する必要があるピヨ。掛け算の性質上、検出度が高くても致命的な故障は見逃せないピヨ。"
    },
    "birdEyeTakeaway": "RPNは影響度・発生度・検出度の積で優先度を可視化するが、影響度が高い項目は単独でも最優先で手を打つ。",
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
    "question": "FMEAで危険優先数（RPN）を使って対策の優先順位を決める際の考え方として、最も適切なものはどれか？",
    "choices": [
      "影響度・発生度・検出度の三つの観点を掛け合わせて評価しつつ、影響度が極めて高い項目は優先的に対策する",
      "発生しやすい不具合だけを抽出し、影響度や検出度は後から参考程度に確認する",
      "一度算出した優先順位は量産終了まで固定し、改善後の再評価は行わない"
    ],
    "explanation": "RPNは3要素の積で相対比較する指標ですが、重大な安全リスクにつながる高影響度項目は合計点にかかわらず優先対策します。",
    "answerIndex": 0
  }
};
