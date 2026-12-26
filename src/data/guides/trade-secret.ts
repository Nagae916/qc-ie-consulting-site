export default {
  "id": "trade-secret",
  "title": "営業秘密管理（不正競争防止法）",
  "href": "/guides/engineer/trade-secret",
  "category": "csr",
  "domainId": "csr",
  "secondaryDomains": [
    "management"
  ],
  "registeredOn": "2026-12-26",
  "number": 464,
  "summary": "営業秘密管理（不正競争防止法）は、製造ノウハウ・設計データ・顧客名簿などの重要情報を法的保護の対象とするため、「秘密管理性・有用性・非公知性」の3要件を満たすよう管理する取り組みです。",
  "unified_group": "製品安全・知財・BCP・セキュリティ",
  "index": {
    "field": "production",
    "theme": "economics",
    "secondary": [],
    "themeTags": [
      "risk"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Trade Secret Protection"
    ]
  },
  "related": [
    {
      "id": "intellectual-property",
      "role": "prerequisite",
      "reason": "前提・基礎"
    }
  ],
  "body": {
    "practicalPoints": [
      "どれほど価値あるノウハウでも、社内誰でも閲覧・持ち出しできる状態では「秘密管理性」が認められず、不正競争防止法で保護されない。",
      "アクセス権限の制限、マル秘表示、持ち出しルール、退職時の誓約・アカウント削除など「秘密として管理している実態」が必須。",
      "特許で公開して守る技術と、営業秘密として秘匿管理する製造ノウハウを明確に仕分けることが技術流出防止の要。"
    ],
    "dialogue": {
      "kyu": "門外不出の製造ノウハウを社内共有フォルダに置いてるけど、社員しか見ないから営業秘密として守られるキュ？",
      "ai": "社員全員が自由にアクセス・コピーできる状態だと、法律上の『秘密管理性』が認められないことがあるピヨ！閲覧権限の限定やマル秘表示、持ち出し管理を徹底して初めて法的な保護を受けられるピヨ。"
    },
    "birdEyeTakeaway": "営業秘密として法的保護を受けるには、有用性・非公知性に加えてアクセス制限や秘密表示による「秘密管理性」の実態が必須。",
    "certifications": [
      {
        "certId": "it-passport"
      },
      {
        "certId": "pe-ie"
      }
    ]
  },
  "quiz": {
    "question": "不正競争防止法における「営業秘密」の3要件のうち、企業内の情報管理体制が最も厳しく問われる要件はどれか？",
    "choices": [
      "アクセス制限や秘密表示などにより、秘密として明確に管理されている実態を示す秘密管理性",
      "新聞やホームページで一般公開されており、誰でも検索して閲覧できる公知性",
      "特許庁へ出願して公開公報に掲載されていること"
    ],
    "explanation": "営業秘密の3要件は「秘密管理性」「有用性」「非公知性」であり、実務では秘密管理性の整備が法的保護の分かれ目になります。",
    "answerIndex": 0
  }
};
