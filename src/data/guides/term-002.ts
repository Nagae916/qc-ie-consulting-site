export default {
  "id": "term-002",
  "title": "要求品質",
  "featuredOnMap": true,
  "category": "quality",
  "summary": "要求品質は、顧客が製品やサービスに対して求める価値や使いやすさなどを、顧客の言葉のまま体系的に整理した品質要件であり、品質機能展開（QFD）で技術仕様へ変換する入口となります。",
  "domainId": "customer-service",
  "secondaryDomains": [
    "design-qa"
  ],
  "registeredOn": null,
  "href": "/guides/engineer/required-quality",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "plan",
      "design"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "Required Quality"
    ]
  },
  "related": [
    {
      "id": "term-001",
      "role": "companion",
      "reason": "顧客が困る場面から、製品に求める品質を使い手の言葉に整理できます。"
    },
    {
      "id": "term-004",
      "role": "companion",
      "reason": "利用者の言葉が品質表の行になるため、要望をどう整理するかが見えます。"
    },
    {
      "id": "term-005",
      "role": "companion",
      "reason": "求める品質と、満たせたかを測る特性を混同せずに書けます。"
    },
    {
      "id": "term-003",
      "role": "companion",
      "reason": "使う人が求める品質と、設計が狙う測定可能な水準の違いを整理できます。"
    }
  ],
  "quiz": {
    "question": "品質機能展開（QFD）で要求品質を整理する際の基本姿勢として、最も適切なものはどれか？",
    "choices": [
      "顧客の視点と表現を保ったまま階層的に整理し、重要度を付けてから技術的な品質特性へ展開する",
      "顧客の曖昧な表現はすべて排除し、既存の製造設備で作れる寸法公差だけを並べる",
      "要求品質の優先順位は付けず、すべての項目に同じコストと開発工数を均等配分する"
    ],
    "explanation": "要求品質は顧客目線の表現を保ちつつ体系化・重み付けを行い、その後に技術的な品質特性へ翻訳します。",
    "answerIndex": 0
  },
  "body": {
    "practicalPoints": [
      "「持ちやすい」「すぐ温まる」など顧客目線の表現を保ち、最初から技術者の都合で手段にすり替えない。",
      "親和図法や系統図を用いて一次・二次・三次レベルへ階層化すると、抜け漏れや重複を防ぎながら重要度付けができる。",
      "競合比較や顧客満足度調査と組み合わせることで、差別化に効く重点要求品質を特定できる。"
    ],
    "dialogue": {
      "kyu": "要求品質って、最初から寸法や重量みたいな技術用語で書いたほうが設計しやすいんじゃないキュ？",
      "ai": "最初から技術用語にすると、お客さんが本当に望んでいる価値を見失いやすいピヨ。まずは顧客の言葉で要求品質を整理してから、QFDで品質特性へ変換するのが定石ピヨ。"
    },
    "birdEyeTakeaway": "要求品質は顧客の言葉を階層化して重要度を見極め、技術仕様（品質特性）へ橋渡しする顧客起点の設計図。",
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
        "id": "term-001",
        "role": "prerequisite"
      },
      {
        "id": "term-005",
        "role": "companion"
      },
      {
        "id": "term-004",
        "role": "companion"
      },
      {
        "id": "term-003",
        "role": "next"
      }
    ]
  }
};
