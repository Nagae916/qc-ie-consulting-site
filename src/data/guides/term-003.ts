export default {
  "id": "term-003",
  "title": "設計品質",
  "featuredOnMap": true,
  "category": "quality",
  "summary": "設計品質は、顧客の要求品質を満たすために「どの水準の性能・機能・信頼性を狙って製品を設計するか」を定めた品質（ねらいの品質）であり、図面や仕様書として具体化されます。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/qc/design-quality",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [
      "production"
    ],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "design"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "Quality of Design"
    ]
  },
  "related": [
    {
      "id": "term-073",
      "role": "companion",
      "reason": "設計で狙う水準を、レビューで要求や実現根拠と照合できます。"
    },
    {
      "id": "term-074",
      "role": "companion",
      "reason": "狙った機能が失われる故障のしかたを考え、設計に対策を戻せます。"
    },
    {
      "id": "term-075",
      "role": "companion",
      "reason": "設計で防ぎたい機能喪失を起点に、成立する原因の組み合わせを洗い出せます。"
    },
    {
      "id": "term-002",
      "role": "companion",
      "reason": "使う人が求める品質と、設計が狙う測定可能な水準の違いを整理できます。"
    }
  ],
  "quiz": {
    "question": "設計品質（ねらいの品質）と適合品質（できばえの品質）の関係として、最も適切なものはどれか？",
    "choices": [
      "設計品質は仕様として狙う品質水準を定め、適合品質は製造工程でその仕様どおりに作り込む度合いを表す",
      "設計品質は出荷検査での合格率だけを指し、図面や仕様の妥当性とは無関係である",
      "適合品質さえ高めれば、設計品質の不足は製造現場の作業スピードで完全に補える"
    ],
    "explanation": "設計品質は「ねらいの品質」、適合品質は「できばえの品質」であり、両者を揃えて初めて顧客が満足する品質が実現します。",
    "answerIndex": 0
  },
  "secondaryDomains": [
    "customer-service"
  ],
  "body": {
    "practicalPoints": [
      "製造工程で図面どおりに作る「適合品質（できばえの品質）」と対になる概念であり、設計品質が低いとどれだけ正確に作っても顧客満足は得られない。",
      "性能・耐久性・安全性とコスト・納期・製造しやすさのトレードオフを定量的に見極め、狙う水準を明確に決める。",
      "デザインレビューやDFMEAを通じて設計段階の潜在不良を潰し込むことで、量産後の手戻りや市場クレームを大幅に減らせる。"
    ],
    "dialogue": {
      "kyu": "工場で図面どおりにミスなく作っていれば、製品全体の品質は完璧ってことじゃないのかキュ？",
      "ai": "それは適合品質の話ピヨ。そもそも図面で決めたねらいの水準、つまり設計品質が顧客の期待とズレていたら、いくら正確に作っても喜ばれない製品になってしまうピヨ。"
    },
    "birdEyeTakeaway": "設計品質は「何を作るか・どこまで狙うか」を定めるねらいの品質であり、適合品質と両輪で製品価値を決める。",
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
        "id": "conformance-quality",
        "role": "companion"
      },
      {
        "id": "term-005",
        "role": "companion"
      },
      {
        "id": "term-073",
        "role": "next"
      }
    ]
  }
};
