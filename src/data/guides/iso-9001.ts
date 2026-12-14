export default {
  "id": "iso-9001",
  "title": "ISO 9001（品質マネジメントシステム）",
  "href": "/guides/engineer/iso-9001",
  "category": "quality",
  "domainId": "management",
  "secondaryDomains": ["design-qa"],
  "registeredOn": "2026-12-09",
  "number": 261,
  "summary": "「良い製品そのものの規格」ではなく、「良い製品やサービスを毎回ブレずに生み出し続ける『会社の仕組み』の国際基準」。",
  "unified_group": "TQM・品質経営・ISO",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "plan"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "ISO 9001 (QMS)"
    ]
  },
  "related": [
    {
      "id": "term-042",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "term-043",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "management-review",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-037",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "ISO 9001（品質マネジメントシステム）",
    "english": "ISO 9001 (QMS)",
    "formalDefinition": "顧客要求事項および適用される法令・規制要求事項を満たした製品・サービスを一貫して提供し、顧客満足を継続的に高めるための品質マネジメントシステム（QMS）に関する国際規格。",
    "definitionSource": "JIS Q 9001（ISO 9001：品質マネジメントシステム−要求事項）・品質管理検定（QC検定）公式テキストに基づく。",
    "plainSummary": "「良い製品そのものの規格」ではなく、「良い製品やサービスを毎回ブレずに生み出し続ける『会社の仕組み』の国際基準」。認証バッジを取ることがゴールではなく、現場のPDCAとリスク予防を回して顧客の信頼を守るための設計図です。",
    "certifications": [
      { "certId": "qc-kentei" },
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "iso-9001-concept",
      "lead": "ISO 9001（品質マネジメントシステム）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "プロセスアプローチ",
            "termId": "term-042"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "リスクベース思考",
            "termId": "term-043"
          },
          {
            "label": "内部監査",
            "termId": "term-040"
          },
          {
            "label": "マネジメントレビュー",
            "termId": "management-review"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "QMS再構築",
            "termId": "term-037"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「ISO 9001を取れば最高品質の製品になる」の誤解",
        "cueQuestion": "ISO 9001の認証マークが付いている会社の製品なら、どんな会社より性能が高くて絶対に壊れないってことだよね？",
        "aiAnswer": "そこはよく誤解されるポイントだよ！ISO 9001は『製品の性能規格』ではなく『マネジメントの仕組みの規格』なんだ。つまり『顧客との約束（仕様）を安定して守り、不具合が起きても原因を直して改善し続けられる組織体制があるか』を問う規格なんだよ。",
        "questionConclusion": "製品スペックの規格ではない",
        "points": [
          "ISO 9001は製品自体のスペック（製品規格）ではなく、顧客要求を満たし続けるための組織の仕組み（マネジメントシステム規格）。",
          "業種や規模を問わず、製造業だけでなくサービス業・IT・自治体まで幅広く適用できるのが特徴。"
        ],
        "questionFigure": {
          "asset": "iso-9001-q1",
          "alt": "ISO取得＝世界一の高性能！"
        },
        "answerFigure": {
          "asset": "iso-9001-a1",
          "alt": "製品そのものではなく『仕組み』の基準！　約束を守り続ける組織の仕組み"
        }
      },
      {
        "perspective": "視点2：「審査に通るための書類づくり（ISOの形骸化）」の罠",
        "cueQuestion": "来月ISOの審査があるから、普段は使っていない立派なマニュアルと記録を急いで大量に作らなきゃ！",
        "aiAnswer": "それが一番もったいない『形骸化』だよ！ISO 9001は書類を大量に作ることを求めていないんだ。今の日常業務（受注・設計・製造・点検）そのものをリスクベース思考とPDCAで回しやすい形に整え、普段の記録をそのまま使う『本業と一体のQMS』にして初めて経営の武器になるんだよ。",
        "questionConclusion": "審査用の二重管理は現場を疲弊させる",
        "points": [
          "審査対策のためだけに別枠の書類・記録を作る二重管理は現場を疲弊させ、ISOの形骸化を招く。",
          "2015年版以降で重視される「リスクベース思考」と「リーダーシップ」を日常業務へ統合し、事業成果と直結するQMSとして運用することが重要。"
        ],
        "questionFigure": {
          "asset": "iso-9001-q2",
          "alt": "審査の日だけ書類を揃えよう！"
        },
        "answerFigure": {
          "asset": "iso-9001-a2",
          "alt": "本業のやり方＝QMSに一本化！　書類仕事ではなく本業の仕組み化"
        }
      }
    ],
    "quizzes": [
      {
        "question": "ISO 9001が規定している対象として、最も適切な説明はどれか。",
        "choices": [
          "顧客要求や法令を満たした製品・サービスを一貫して提供し続けるための、組織の品質マネジメントの仕組み",
          "工業製品の寸法公差や材料強度など、製品単体の物理的な性能基準",
          "企業の株式上場や財務諸表の監査に関する会計基準"
        ],
        "answerIndex": 0,
        "explanation": "ISO 9001は製品規格ではなくマネジメントシステム規格であり、プロセスアプローチとPDCAによって安定した品質提供と顧客満足向上を図る仕組みを定めています。"
      },
      {
        "question": "ISO 9001の形骸化を防ぎ、経営や現場の改善に役立てるための運用方針として最も適切なものはどれか。",
        "choices": [
          "審査用の別書類を増やすのではなく、日常の業務プロセスや経営方針とQMSを一体化させてPDCAを回す",
          "品質保証部だけでマニュアルを管理し、経営層や現場部門は審査の当日だけ関与する",
          "過去の不適合やクレーム記録をすべて非公開にし、是正処置の発生件数をゼロに見せる"
        ],
        "answerIndex": 0,
        "explanation": "QMSは本業と切り離すと負担だけが増えます。経営層のリーダーシップのもと、日常業務の仕組みと一体化してリスク予防と継続的改善を回すことが成功の鍵です。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-042"
      ],
      "extensions": [
        "term-043",
        "term-040",
        "management-review",
        "term-037"
      ]
    }
  }
};
