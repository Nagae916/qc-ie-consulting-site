export default {
  "id": "ohs-management",
  "title": "労働安全衛生マネジメント（ISO 45001）",
  "href": "/guides/engineer/ohs-management",
  "category": "csr",
  "domainId": "csr",
  "secondaryDomains": ["production"],
  "summary": "事故が起きてから謝るのではなく、危険の芽（ハザード）を先回りで潰し続ける「組織ぐるみの安全システム」。",
  "registeredOn": "2026-12-03",
  "number": 442,
  "unified_group": "労働安全衛生・人・働き方",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "risk"
    ],
    "processTags": [
      "plan"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Occupational Health & Safety (ISO 45001)"
    ]
  },
  "related": [
    {
      "id": "industrial-safety-health-act",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-067",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "労働安全衛生マネジメント（ISO 45001）",
    "english": "Occupational Health & Safety (ISO 45001)",
    "formalDefinition": "労働災害や職業性疾病を未然に防止し、安全で健康的な職場環境を継続的に改善するために、リスクアセスメントを軸としたPDCAサイクルを組織全体で運用する国際規格（ISO 45001 / JIS Q 45001）に基づく管理の仕組み。",
    "definitionSource": "ISO 45001:2018 / JIS Q 45001:2018「労働安全衛生マネジメントシステム―要求事項及び利用の手引」",
    "plainSummary": "事故が起きてから謝るのではなく、危険の芽（ハザード）を先回りで潰し続ける「組織ぐるみの安全システム」。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "pe-ie" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "ohs-management-concept",
      "lead": "ISO 45001 のPDCAと「トップ×現場」の中心構造"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "5S（整理・整頓・清掃・清潔・躾）（準備中）"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "労働安全リスクアセスメント（準備中）"
          },
          {
            "label": "労働安全衛生法（安衛法）",
            "href": "/guides/engineer/industrial-safety-health-act"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "CSR",
            "href": "/guides/engineer/csr"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「気をつけよう！」と安全標語を増やせば事故は減るのか？",
        "cueQuestion": "工場の壁に「安全第一！」「指差し確認！」ってポスターをたくさん貼って、みんなに気をつけてもらえば労災はゼロになるキュ？",
        "questionConclusion": "人の注意力頼みではヒューマンエラーを防げない",
        "aiAnswer": "人は誰でも疲れたり焦ったりすればうっかりミスをするピヨ。だから「気をつける」という精神論だけでは事故はなくならないピヨね。\nISO 45001では「管理の優先順位（ヒエラルキー）」を重視していて、まずは**危険そのものを無くす（除去・代替）**、次に**安全カバーやインターロックなどの工学的対策**を講じ、人の注意や保護具は最後の砦にするピヨよ。",
        "points": [
          "対策の優先順位：注意喚起や保護具に頼る前に、危険源の除去・代替や安全装置による工学的対策を優先する。",
          "未然防止のリスクアセスメント：事故後の対処ではなく、作業前に潜む危険源を洗い出してリスクを低減する。"
        ],
        "questionFigure": {
          "asset": "ohs-management-q1",
          "alt": "気合と注意で防げる？"
        },
        "answerFigure": {
          "asset": "ohs-management-a1",
          "alt": "仕組みで危険を絶つのが最優先！　精神論より「危険の除去・工学的対策」を優先する"
        }
      },
      {
        "perspective": "視点2：安全衛生マニュアルは管理部だけで作って配ればいいのか？",
        "cueQuestion": "ISO 45001のルール作りは、安全担当のスタッフと経営陣だけでしっかり決めて、現場に配ればスムーズに進むキュ？",
        "questionConclusion": "現場の参加がないルールは形骸化する",
        "aiAnswer": "ISO 45001が他のISO規格以上に強く求めているのが「働く人（非管理職を含む労働者）の協議と参加」ピヨ！\n実際の危険やヒヤリハットを一番知っているのは、毎日機械を触っている現場の人たちピヨね。\n経営トップの責任と現場の声のやり取りが噛み合って初めて、本当に守られる生きた安全システムになるピヨよ。",
        "points": [
          "労働者の協議と参加：リスク評価や対策検討の場に現場の作業員を参加させ、実態に即したルールを作る。",
          "心理的安全な報告文化：ヒヤリハットや危険箇所を報告しても責められない環境を整え、重大事故の芽を摘む。"
        ],
        "questionFigure": {
          "asset": "ohs-management-q2",
          "alt": "プロが作って配ればOK？"
        },
        "answerFigure": {
          "asset": "ohs-management-a2",
          "alt": "現場の声が安全の核！　経営層のリーダーシップと労働者の参加が両輪"
        }
      }
    ],
    "quizzes": [
      {
        "question": "ISO 45001におけるリスク低減対策の優先順位として、最も優先度が高いアプローチはどれか？",
        "choices": [
          "作業員への注意喚起ポスターの掲示と朝礼での唱和",
          "危険源そのものの除去や、より安全な物質・工程への代替",
          "ヘルメットや防じんマスクなど個人用保護具の着用徹底"
        ],
        "answerIndex": 1,
        "explanation": "安全衛生対策は「除去 → 代替 → 工学的対策 → 管理的対策 → 個人用保護具」の順で優先します。人の注意や保護具は最後の防御策です。"
      },
      {
        "question": "ISO 45001の運用において、経営層のリーダーシップと並んで特に重要視されている要素はどれか？",
        "choices": [
          "現場で働く労働者（非管理職を含む）との協議および参加",
          "製品単価を引き下げるための徹底的な原価企画",
          "外部顧客へのマーケティングアンケートの定期実施"
        ],
        "answerIndex": 0,
        "explanation": "ISO 45001では、リスクの当事者である労働者（および労働者代表）が危険源の特定や対策検討へ主体的に参加・協議することを明確な要求事項としています。"
      }
    ],
    "related": {
      "prerequisites": [],
      "extensions": [
        "industrial-safety-health-act",
        "term-067"
      ]
    }
  }
};
