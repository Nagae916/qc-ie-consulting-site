export default {
  "id": "type1-type2-error",
  "title": "第1種の過誤（α）と第2種の過誤（β）",
  "href": "/guides/engineer/type1-type2-error",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 407,
  "summary": "第1種の過誤（α）は「本当は差がない（帰無仮説が正しい）のに誤って差があると判定する誤り」、第2種の過誤（β）は「本当は差がある（対立仮説が正しい）のに見逃す誤り」です。",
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
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Type I Error & Type II Error"
    ]
  },
  "related": [
    {
      "id": "term-017",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "p-value-significance",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "αは「あわて者の誤り（偽陽性）」、βは「ぼんやり者の誤り（偽陰性）」と呼ばれ、抜取検査の生産者危険・消費者危険と対応する。",
      "サンプルサイズを固定したまま有意水準αを極端に厳しくすると、逆に真の効果を見逃すβが大きくなるトレードオフがある。",
      "αとβの両方を小さく抑えたい場合は、検定前に必要なサンプルサイズを設計（検出力分析）することが不可欠。"
    ],
    "dialogue": {
      "kyu": "誤って『効果あり』と判定したくないから、有意水準はうんと小さくしておけば完璧だキュ？",
      "ai": "それだけだと、本当は効いている大事な改善や異常を見逃す『第2種の過誤（β）』が増えてしまうピヨ！誤報と過小検出のバランスを見て、必要なサンプル数を設計するのが統計の勘所ピヨ。"
    },
    "birdEyeTakeaway": "第1種の過誤（誤報）と第2種の過誤（見逃し）はサンプル数一定下でトレードオフにあり、事前の標本数設計で両方を制御する。",
    "certifications": [
      {
        "certId": "toukei-2"
      },
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "仮説検定における「第1種の過誤」と「第2種の過誤」の説明として、最も適切なものはどれか？",
    "choices": [
      "第1種の過誤は本当は差がないのに差があると誤認すること、第2種の過誤は本当は差があるのに見逃すこと",
      "第1種の過誤は計算ミスのこと、第2種の過誤はグラフの描き間違いのこと",
      "有意水準を小さくすれば、サンプル数を変えずに第1種と第2種の過誤を両方同時に減らせる"
    ],
    "explanation": "第1種の過誤（α）は帰無仮説の誤棄却（偽陽性）、第2種の過誤（β）は誤採択（偽陰性・見逃し）を指します。",
    "answerIndex": 0
  }
};
