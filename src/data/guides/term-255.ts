export default {
  "id": "term-255",
  "title": "TQM（総合的品質管理）",
  "href": "/guides/engineer/tqm",
  "category": "quality",
  "domainId": "management",
  "secondaryDomains": ["design-qa"],
  "summary": "品質を品保部門だけの仕事にせず、経営から営業・開発・現場まで全員で回し続ける「会社まるごとの品質経営」。",
  "registeredOn": "2026-12-03",
  "number": 255,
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
      "Total Quality Management"
    ]
  },
  "related": [
    {
      "id": "hoshin-kanri",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "daily-management",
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
    "term": "TQM（総合的品質管理）",
    "english": "Total Quality Management",
    "formalDefinition": "品質を中心に据え、経営トップから第一線の現場まですべての部門・全員が参加して、顧客満足と組織の長期的な成功を目指す全社的なマネジメントアプローチ。方針管理・日常管理・機能別管理などを体系的に運用する。",
    "definitionSource": "JIS Q 9000／日本科学技術連盟（JUSE）・日本品質管理学会（JSQC）",
    "plainSummary": "品質を品保部門だけの仕事にせず、経営から営業・開発・現場まで全員で回し続ける「会社まるごとの品質経営」。",
    "certifications": [
      { "certId": "qc-kentei" },
      { "certId": "pe-ie" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "tqm-concept",
      "lead": "TQM（総合的品質管理）の全体構造"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "ISO 9001（品質マネジメントシステム）（準備中）"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "方針管理",
            "href": "/guides/engineer/hoshin-kanri"
          },
          {
            "label": "日常管理（SDCAとPDCA）",
            "href": "/guides/qc/daily-management"
          },
          {
            "label": "機能別管理（準備中）"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "QMS再構築",
            "href": "/guides/engineer/qms-reconstruction"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：品質管理は「品質保証部」と「製造工場」だけがやればいいのか？",
        "cueQuestion": "品質管理なんだから、品質保証部と工場がしっかり不良を減らしていれば十分で、営業や総務には関係ないキュ？",
        "questionConclusion": "一部門任せでは顧客トラブルの根本原因を絶てない",
        "aiAnswer": "製品そのものに不良がなくても、営業がお客様の要望を聞き間違えたり、請求書にミスがあったり、納期連絡が遅れればお客様はガッカリするピヨ！\nTQMの「T（Total＝総合的）」は、**製品だけでなく「仕事の質・経営の質」まで含めて全員・全部門で良くする**という意味ピヨね。\n自分の次の工程（後工程）をお客様と考えてバトンをつなぐのがTQMの出発点ピヨよ。",
        "points": [
          "広義の品質：製品の出来栄えだけでなく、納期・コスト・サービス・事務処理まで含めた業務全体の質を対象にする。",
          "後工程はお客様：社内すべての部門が次の工程を顧客と見なすことで、部門の壁を越えた品質保証が実現する。"
        ],
        "questionFigure": {
          "asset": "tqm-q1",
          "alt": "工場と品保の仕事でしょ？"
        },
        "answerFigure": {
          "asset": "tqm-a1",
          "alt": "全部門の仕事の質が品質！　TQMは「全員参加×全部門」で仕事の質そのものを高める"
        }
      },
      {
        "perspective": "視点2：TQMは現場の「QCサークル（小集団活動）」だけ頑張れば回るのか？",
        "cueQuestion": "全員参加ってことは、現場のみんながQCサークルでコツコツ改善活動を頑張っていれば、それがTQMってことキュ？",
        "questionConclusion": "現場任せのボトムアップだけでは経営課題は動かない",
        "aiAnswer": "QCサークルはTQMの大切な一部だけど、現場任せのボトムアップだけでは会社全体の方向性がバラバラになってしまうピヨ。\n経営トップが明確な目標を打ち出す「方針管理」と、日々の業務を安定させる「日常管理」、さらに部門を横断する「機能別管理」を組み合わせて初めてTQMが機能するピヨね。\nトップのリーダーシップと現場の自発的な改善が噛み合ってこそ、強い組織になるピヨよ。",
        "points": [
          "トップの関与が不可欠：TQMは現場任せの活動ではなく、経営トップの強いリーダーシップと方針展開が要になる。",
          "管理体系の連動：方針管理・日常管理・機能別管理を有機的に組み合わせ、事実（データ）に基づいて継続改善を回す。"
        ],
        "questionFigure": {
          "asset": "tqm-q2",
          "alt": "現場の改善活動＝TQM？"
        },
        "answerFigure": {
          "asset": "tqm-a2",
          "alt": "トップと現場の両輪で回す！　トップ主導の方針管理と現場の日常管理を連動させる"
        }
      }
    ],
    "quizzes": [
      {
        "question": "TQM（総合的品質管理）における「Total（総合的）」が示す意味として最も適切なものはどれか？",
        "choices": [
          "製造ラインの最終検査項目を可能な限りすべて全数検査にすること",
          "経営層から現場まですべての部門・全員が参加し、製品だけでなく仕事の質全体を高めること",
          "品質保証部の人員と予算を他の部門よりも大きく配分すること"
        ],
        "answerIndex": 1,
        "explanation": "TQMの「総合的」とは、品質保証部や工場だけでなく、全階層・全部門が参加して製品・サービス・業務プロセス全体の質を高めることを意味します。"
      },
      {
        "question": "TQMを推進するうえで「車の両輪」として組み合わせる代表的な2つの管理体系はどれか？",
        "choices": [
          "方針管理と日常管理",
          "部門別管理と機能別管理",
          "工程管理と在庫管理"
        ],
        "answerIndex": 0,
        "explanation": "TQMでは、経営の重点課題を突破する「方針管理」と、日々の定常業務を標準通りに維持・改善する「日常管理」を車の両輪として運用します（加えて部門横断の「機能別管理」で連携します）。"
      }
    ],
    "related": {
      "prerequisites": [],
      "extensions": [
        "hoshin-kanri",
        "daily-management",
        "term-037"
      ]
    }
  }
};
