export default {
  "id": "four-m",
  "title": "4M",
  "href": "/guides/qc/four-m",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [
    "production"
  ],
  "registeredOn": "2026-12-21",
  "number": 509,
  "summary": "4Mを、ばらつき要因の網羅整理、特性要因図の骨格、変化点管理による不良未然防止の観点から整理します。",
  "unified_group": "プロセス保証・QMS",
  "index": {
    "field": "quality",
    "theme": "process",
    "secondary": [
      "production"
    ],
    "themeTags": [
      "qms",
      "methods"
    ],
    "processTags": [
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "4M (Man, Machine, Material, Method)"
    ]
  },
  "related": [
    {
      "id": "term-052",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "five-whys",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-046",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "4M",
    "english": "4M (Man, Machine, Material, Method)",
    "plainSummary": "4Mを、ばらつき要因の網羅整理、特性要因図の骨格、変化点管理による不良未然防止の観点から整理します。",
    "formalDefinition": "製造現場における品質や生産性のばらつき要因を、人（Man）・設備（Machine）・材料（Material）・方法（Method）の4つの切り口で整理する基本フレームワーク。",
    "definitionComparisons": [
      [
        "4Mと5M1E",
        "基本の4要素（人・設備・材料・方法）に、測定（Measurement）と環境（Environment）を加えて拡張した枠組みが5M1E。"
      ],
      [
        "原因究明と変化点管理",
        "不良発生後の原因整理（特性要因図）に使うだけでなく、普段と違う変化を事前に捉える「4M変更管理」で未然防止に使う。"
      ]
    ],
    "certifications": [
      {
        "certId": "pe-ie"
      },
      {
        "certId": "qc-kentei"
      }
    ],
    "diagram": {
      "kind": "illustration",
      "lead": "人・設備・材料・方法の4方向から、ばらつきの要因を探る。",
      "asset": "four-m",
      "alt": "人、設備、材料、方法の四つの大骨が品質のばらつきにつながる特性要因図。"
    },
    "dialogue": [
      {
        "perspective": "視点1：原因究明・モレ防止の目線",
        "cueQuestion": "「不良の原因を探すとき、思いつきで探すと大事な要因を見落とすキュ！\n人・設備・材料・方法の4Mで切り分けると、モレなくダブりなく整理できるキュ。」",
        "aiAnswer": "「特に『人のミス』ばかりに目が向きがちだけど、設備のガタや作業方法の曖昧さが本当の真因だったケースも多いピヨ。\n4つの視点で偏りなく洗い出すのがコツピヨ。」",
        "points": [
          "特性要因図（魚の骨図）の大骨として使うことで、チーム全員の視点を揃えられます。"
        ]
      },
      {
        "perspective": "視点2：4M変更管理（変化点）の目線",
        "cueQuestion": "「普段どおり作っているはずなのに、急に不良が増えることがあるのはなんでだキュ？」",
        "aiAnswer": "「新人の配属、金型の修理、材料ロットの切替など、4Mのどれかに『変化点』が起きた直後は不良が出やすいピヨ。\n変更を事前に届け出て初物確認する『4M変更管理』が命綱ピヨ。」",
        "points": [
          "突発不良の大半は変化点から生まれるため、4M変更の事前承認と検証が品質保証の要になります。"
        ]
      }
    ],
    "practice": [
      "特性要因図の作成：不良発生時に4Mを大骨に据え、==現場のばらつき要因を網羅的==に洗い出す。",
      "4M変更管理の運用：作業者交代や材料変更を事前申請制にし、==初物検査で突発不良を未然防止==する。",
      "工程監査のチェック軸：協力工場や自社ラインの点検項目を4Mで整理し、==管理抜けのない監査==を行う。",
      "トラブル時の切り分け：異常発生前後の4M履歴を時系列で突き合わせ、==変化点と不良の関連==を素早く特定する。"
    ],
    "quizzes": [
      {
        "question": "製造現場で「4M変更管理」を徹底する主な目的として、最も適切なものはどれですか。",
        "choices": [
          "人や設備や材料や方法の変化点に起因する突発的な不良の発生と流出を防ぐこと",
          "作業者の異動や設備のメンテナンスを一切禁止して現場を完全に固定すること",
          "発生した不良の責任を特定の作業者個人だけに追及すること"
        ],
        "answerIndex": 0,
        "explanation": "品質トラブルの多くは普段と違う変化点で発生します。4Mの変更を事前に把握・検証することで、不良の発生と流出を未然に防ぎます。"
      },
      {
        "question": "基本の4M（人・設備・材料・方法）に、さらに「測定」と「環境」を加えて要因を広く捉えるフレームワークはどれですか。",
        "choices": [
          "5M1E",
          "PDCA",
          "3定"
        ],
        "answerIndex": 0,
        "explanation": "4Mに測定（Measurement）を加えて5M、さらに環境（Environment）を加えて5M1Eとして活用します。"
      }
    ],
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "QC七つ道具",
            "termId": "term-052"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "なぜなぜ分析",
            "termId": "five-whys"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "変更管理",
            "termId": "term-046"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-052"
      ],
      "extensions": [
        "five-whys",
        "term-046"
      ]
    }
  }
};
