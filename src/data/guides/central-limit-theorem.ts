export default {
  "id": "central-limit-theorem",
  "title": "中心極限定理と大数の法則",
  "href": "/guides/engineer/central-limit-theorem",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 400,
  "summary": "大数の法則はサンプル数を増やすほど標本平均が母平均へ近づく性質、中心極限定理は元の分布が正規分布でなくてもサンプル数が十分大きければ標本平均の分布が正規分布に近づく定理です。",
  "unified_group": "確率分布・信頼性統計",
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
      "Central Limit Theorem & Law of Large Numbers"
    ]
  },
  "related": [
    {
      "id": "normal-distribution",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "point-vs-interval-estimation",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-008",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-017",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "大数の法則は「たくさん測れば平均は真の値へ収束する」という安定性、中心極限定理は「標本平均のばらつき方の形が正規分布になる」という分布法則を表す。",
      "中心極限定理のおかげで、元の工程データが多少歪んでいても、Xbar管理図や平均値の区間推定に正規分布を応用できる。",
      "サンプルサイズnを大きくすると、標本平均の標準偏差（標準誤差）はルートn分の1に小さくなる。"
    ],
    "dialogue": {
      "kyu": "大数の法則と中心極限定理って、どっちも『データが多いといい』って同じ意味じゃないのキュ？",
      "ai": "似ているけど役割が違うピヨ！大数の法則は『平均が真の値に近づく』こと、中心極限定理は『標本平均の分布の形が正規分布に近づく』ことを保証してくれるピヨ。"
    },
    "birdEyeTakeaway": "大数の法則は標本平均の真値への収束を、中心極限定理は標本平均の分布の正規近似を保証し、推測統計と管理図を支える。",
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
    "question": "中心極限定理が品質管理や統計解析で極めて重要とされる理由として、最も適切なものはどれか？",
    "choices": [
      "母集団が正規分布でなくても、十分な大きさの標本平均の分布が正規分布に近づくため推定や管理図に応用できる",
      "どのようなデータでもサンプル数を増やせば、個々の測定値そのもののばらつきがゼロになるため",
      "母平均が分からないときは、サンプル数が一個だけでも必ず正規分布として検定できるため"
    ],
    "explanation": "中心極限定理は標本平均の分布が正規分布に近似できることを保証し、Xbar管理図や信頼区間の理論的根拠になります。",
    "answerIndex": 0
  }
};
