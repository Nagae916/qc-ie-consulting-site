export default {
  "id": "product-liability-act",
  "title": "製造物責任法（PL法）",
  "href": "/guides/engineer/product-liability-act",
  "category": "csr",
  "domainId": "csr",
  "secondaryDomains": [
    "design-qa"
  ],
  "registeredOn": "2026-12-26",
  "number": 461,
  "summary": "製造物責任法（PL法）は、製造物の「欠陥」によって人の生命・身体・財産に被害が生じた場合、製造業者等に過失がなくても損害賠償責任を負わせる（無過失責任）法律です。",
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
      "Product Liability Act"
    ]
  },
  "related": [
    {
      "id": "product-safety",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "欠陥は「設計上の欠陥」「製造上の欠陥」「指示・警告上の欠陥（取扱説明書や注意表示の不備）」の3類型に整理される。",
      "被害者側はメーカーの過失を証明する必要はなく、「欠陥の存在」「損害の発生」「両者の因果関係」を立証すれば賠償請求できる。",
      "設計段階の本質安全化、製造工程のトレーサビリティ確保、分かりやすい警告表示の3層でPL予防（PLP）を徹底することが不可欠。"
    ],
    "dialogue": {
      "kyu": "うちはちゃんと検査していたし悪気（過失）もなかったから、製品でケガが起きても責任はないキュ？",
      "ai": "PL法ではメーカーに過失がなくても、製品に『通常有すべき安全性が欠けていた（欠陥）』と認められれば賠償責任を負うピヨ！設計・製造・取扱説明書の3方向から安全を作り込むのが鉄則ピヨ。"
    },
    "birdEyeTakeaway": "PL法は製品の欠陥（設計・製造・警告）による被害へ無過失責任を課すため、上流設計と分かりやすい安全表示が不可欠。",
    "certifications": [
      {
        "certId": "qc-kentei"
      },
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "製造物責任法（PL法）における責任の考え方と欠陥の類型として、最も適切なものはどれか？",
    "choices": [
      "製造業者の過失の有無にかかわらず、設計・製造・指示警告上の欠陥による被害に対して賠償責任が生じる",
      "取扱説明書に注意書きが不足していても、設計図どおりに製造されていれば欠陥とはみなされない",
      "製造業者に故意または重大な過失があることを被害者が立証した場合のみ賠償責任が生じる"
    ],
    "explanation": "PL法は無過失責任を採用しており、設計・製造だけでなく指示・警告上の不備も欠陥の対象となります。",
    "answerIndex": 0
  }
};
