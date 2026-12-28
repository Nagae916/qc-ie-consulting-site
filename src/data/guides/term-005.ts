export default {
  "id": "term-005",
  "title": "品質特性",
  "category": "quality",
  "summary": "品質特性は、製品やサービスが持つ品質の良否を客観的に評価・管理するために定めた具体的な性質（寸法・強度・応答時間・外観など）であり、測定可能な代用特性へ落とし込んで工程管理に活用します。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/qc/quality-characteristics",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms",
      "methods"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "Quality Characteristics"
    ]
  },
  "related": [
    {
      "id": "term-001",
      "role": "companion",
      "reason": "要望と、その要望に応えたかを確かめる測定項目の違いが分かります。"
    },
    {
      "id": "term-002",
      "role": "companion",
      "reason": "求める品質と、満たせたかを測る特性を混同せずに書けます。"
    },
    {
      "id": "term-004",
      "role": "companion",
      "reason": "品質表の交点で、どの品質特性が一つの要求を確かめるか読めます。"
    }
  ],
  "quiz": {
    "question": "品質管理における「代用特性」を設定する際の考え方として、最も適切なものはどれか？",
    "choices": [
      "顧客が求める真の品質特性と強い相関があり、設計や製造現場で客観的に測定できる指標を選ぶ",
      "顧客満足との関連は確認せず、既存の測定器で最も簡単に測れる数値だけを採用する",
      "感覚的な評価をそのまま残し、数値化や基準設定は検査員の経験に委ねる"
    ],
    "explanation": "代用特性は真の品質特性との相関が裏付けられ、かつ客観的に測定・管理できる指標であることが不可欠です。",
    "answerIndex": 0
  },
  "secondaryDomains": [
    "data"
  ],
  "body": {
    "practicalPoints": [
      "顧客が最終的に感じる「真の品質特性（乗り心地・美味しさ等）」は直接測りにくいため、設計や工場で測定・管理できる「代用特性（振動値・糖度等）」へ翻訳する。",
      "代用特性の選定を誤ると、社内検査は合格しても顧客不満が出る「管理の空振り」が起きるため、真の品質特性との相関を検証する。",
      "連続値で測る計量値特性と、良否や欠点数で数える計数値特性を区別すると、適切な管理図や検査方法を選びやすくなる。"
    ],
    "dialogue": {
      "kyu": "「使いやすい」「丈夫だ」みたいな感覚のまま品質を管理しちゃダメなのかキュ？",
      "ai": "感覚のままだと人によって判断がブレて、工程の改善もできないピヨ。寸法や強度のように客観的に測れる品質特性や代用特性に置き換えることで、初めて安定した品質管理ができるピヨ。"
    },
    "birdEyeTakeaway": "品質特性は顧客価値を測れる形にした管理の物差しであり、真の品質特性と代用特性のつながり検証が要。",
    "certifications": [
      {
        "certId": "qc-kentei"
      },
      {
        "certId": "pe-ie"
      }
    ],
    "skillTree": [
      {
        "id": "term-002",
        "role": "prerequisite"
      },
      {
        "id": "term-003",
        "role": "companion"
      },
      {
        "id": "term-004",
        "role": "companion"
      },
      {
        "id": "conformance-quality",
        "role": "next"
      }
    ]
  }
};
