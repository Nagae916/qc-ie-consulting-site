export default {
  "id": "cost-of-quality",
  "title": "品質コスト（COQ）",
  "href": "/guides/qc/cost-of-quality",
  "category": "quality",
  "domainId": "management",
  "secondaryDomains": [
    "design-qa"
  ],
  "registeredOn": "2026-12-16",
  "number": 506,
  "summary": "製品やサービスの品質を維持・向上させるための費用と、品質不良によって発生する損失を合算した総コスト。",
  "unified_group": "原価管理・管理会計・投資評価",
  "index": {
    "field": "quality",
    "theme": "economics",
    "secondary": [],
    "themeTags": [
      "economics",
      "qms"
    ],
    "processTags": [
      "plan",
      "design",
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Cost of Quality",
      "品質コスト",
      "COQ",
      "PAF法"
    ]
  },
  "related": [
    {
      "id": "term-078",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-004",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "fool-proof",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-074",
      "role": "next",
      "reason": "応用・統合"
    }
  ],
  "platform": {
    "format": "compact",
    "term": "品質コスト（COQ）",
    "english": "Cost of Quality",
    "plainSummary": "製品やサービスの品質を維持・向上させるための費用と、品質不良によって発生する損失を合算した総コスト。",
    "formalDefinition": "製品やサービスの品質を維持・向上させるための費用と、品質不良によって発生する損失を合算した総コスト（Cost of Quality / COQ）。",
    "definitionComparisons": [
      [
        "PAF法の4分類",
        "適合コスト＝「予防コスト（P：設計レビュー・教育・ポカヨケ）」＋「評価コスト（A：受入・工程・出荷検査）」\n不適合コスト＝「内部失敗コスト（IF：社内の手直し・廃棄・再検査）」＋「外部失敗コスト（EF：市場クレーム・リコール・信用失墜）」"
      ],
      [
        "経験則",
        "予防に1を投じれば、検査の10、市場流出後の100の損失を防げる（1：10：100の法則）。"
      ]
    ],
    "certifications": [],
    "workbench": "cost-of-quality",
    "diagram": {
      "kind": "motion",
      "lead": "品質向上はコスト増ではない。予防コストを計画的に増やすことで失敗コストが大きく減り、トータルの品質コストは下がる。"
    },
    "dialogue": [
      {
        "perspective": "視点1：現場・品質保証の目線",
        "cueQuestion": "品質を良くしようとすると、検査員を増やしたり高い設備を入れたりして、結局コストが上がるだけじゃないのキュ？\n「品質とコストはトレードオフ」ってよく聞くキュ。",
        "aiAnswer": "実は一番高くついているのは、手直しや廃棄、市場クレームの「失敗コスト」ピヨ！\n予防にお金をケチると失敗コストが雪だるま式に膨らむピヨ。逆に、設計レビューやポカヨケに少し投資するだけで、手直しとクレームが激減してトータルの品質コストはむしろ下がるピヨ。",
        "points": [
          "検査を増やす（評価コスト増）だけでは不良自体は減りません。源流の予防コストへ予算を移すことで、品質向上とコスト削減を同時に達成できます。"
        ]
      },
      {
        "perspective": "視点2：経営・マネジメントの目線",
        "cueQuestion": "なるほどキュ！でも工場の手直し作業やクレーム対応の工数って、普段の会計帳簿にはまとまって出てこないキュ。\nどうやって経営層に伝えればいいキュ？",
        "aiAnswer": "PAFの4分類で「隠れた失敗コスト」を金額換算して見せるのが一番効くピヨ！\n「不良率が下がりました」より「予防に200万円投資すれば、年間1,200万円の手直し・廃棄ロスが消えます」と金額で語れば、経営会議でも一気に意思決定が進むピヨ。",
        "points": [
          "品質コストは「品質の言葉（不良率）」を「経営の言葉（金額）」へ翻訳する強力な共通言語です。"
        ]
      }
    ],
    "practice": [
      "品質改善投資のROI説明：ポカヨケ導入・自動検査・設計レビュー強化の稟議で、==失敗コスト削減額==を試算し投資回収の根拠を示す。",
      "隠れた品質ロスの可視化：廃棄費だけでなく、選別・手直し・再検査・クレーム対応にかかる==人件費を月次集計==し、改善の優先テーマを絞る。",
      "品質保証予算の再配分：出荷検査に偏った人員・予算（評価コスト過多）を、==上流の工程設計・予防保全==（予防コスト）へシフトする判断軸にする。"
    ],
    "quizzes": [
      {
        "question": "品質コストの考え方（PAF法）に基づき、トータルの品質コストを効果的に引き下げるアプローチとして最も適切なものはどれですか。",
        "choices": [
          "設計レビューや工程の仕組み化など予防コストへ適切に投資し、手直しや市場クレームの失敗コストを減らす",
          "予防や検査にかかる費用をすべて削減し、市場からクレームが来た製品だけを都度交換する",
          "設計や工程は一切変えず、出荷前の全数検査員を大幅に増やして不良品の流出だけを防ぐ"
        ],
        "answerIndex": 0,
        "explanation": "品質コストでは、設計や工程での予防コストへ計画的に投資することで、はるかに高額な内部・外部失敗コストを大幅に削減し、総コストを最小化できます。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "原価管理",
            "termId": "term-078"
          },
          {
            "label": "品質KPI",
            "termId": "term-041"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "品質コスト（COQ）",
            "termId": "cost-of-quality"
          },
          {
            "label": "QFD",
            "termId": "term-004"
          },
          {
            "label": "フールプルーフ",
            "termId": "fool-proof"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "FMEA",
            "termId": "term-074"
          },
          {
            "label": "VE/VA",
            "termId": "term-077"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "TQM",
            "termId": "term-255"
          },
          {
            "label": "KPIマネジメント",
            "termId": "term-064"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-078",
        "term-041"
      ],
      "extensions": [
        "term-074",
        "term-077",
        "term-255",
        "term-064"
      ]
    }
  }
};
