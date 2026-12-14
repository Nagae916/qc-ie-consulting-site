export default {
  "id": "daily-management",
  "title": "日常管理（SDCAとPDCA）",
  "href": "/guides/qc/daily-management",
  "category": "quality",
  "domainId": "management",
  "secondaryDomains": ["design-qa"],
  "summary": "毎日当たり前の品質・納期・安全をブレずに守り抜き、異常が出たらすぐ直して標準を強くする「現場の土台づくり」。",
  "registeredOn": "2026-12-03",
  "number": 257,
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
      "Daily Management"
    ]
  },
  "related": [
    {
      "id": "term-045",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "hoshin-kanri",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "日常管理（SDCAとPDCA）",
    "english": "Daily Management",
    "formalDefinition": "各部門・現場が本来の役割を果たすために、日々の定常業務を標準通りに維持・管理（SDCA）し、異常が発生した際に速やかに原因を究明して再発防止と継続的改善（PDCA）を行う基本的な管理活動。",
    "definitionSource": "日本品質管理学会（JSQC）標準「日常管理の指針」／JIS Q 9000",
    "plainSummary": "毎日当たり前の品質・納期・安全をブレずに守り抜き、異常が出たらすぐ直して標準を強くする「現場の土台づくり」。",
    "certifications": [
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "daily-management-concept",
      "lead": "SDCA（維持）とPDCA（改善）の階段モデル"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "標準化",
            "href": "/guides/engineer/standardization"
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
            "label": "PDCAサイクルとSDCAサイクル（準備中）"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "作業標準書（準備中）"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：改善（PDCA）ばかり回していれば現場は良くなるのか？",
        "cueQuestion": "今の時代は変化が激しいんだから、維持（SDCA）なんて後回しにして、毎日ガンガン改善（PDCA）だけ回せばいいキュ？",
        "questionConclusion": "維持の仕組みがないと改善効果は元に戻る",
        "aiAnswer": "せっかく改善して一時的に良くなっても、標準化して守り続ける仕組み（SDCA）がないと、人が替わった瞬間に元のやり方へ逆戻りしてしまうピヨ。\nまずは標準通りに回してバラつきを抑える「SDCA」で足元を固め、その土台の上で「PDCA」を回すから水準が階段状に上がっていくピヨね。\n改善した結果を次の新しい「S（標準）」に書き換えるまでがセットピヨよ。",
        "points": [
          "SDCAとPDCAの役割分担：SDCAで現在の水準を安定維持し、PDCAで水準そのものを一段引き上げる。",
          "歯止めとしての標準化：改善で得た良いやり方は作業標準へ落とし込み、誰でも再現できる状態にする。"
        ],
        "questionFigure": {
          "asset": "daily-management-q1",
          "alt": "改善すれば勝手に上がる？"
        },
        "answerFigure": {
          "asset": "daily-management-a1",
          "alt": "SDCAが歯止めになる！　SDCAで定着させて初めてPDCAが積み上がる"
        }
      },
      {
        "perspective": "視点2：方針管理と日常管理はどう使い分けるのか？",
        "cueQuestion": "方針管理と日常管理って、どっちもPDCAを回すなら名前が違うだけで同じ活動じゃないキュ？",
        "questionConclusion": "混ぜると重要課題も日常も中途半端になる",
        "aiAnswer": "似て見えるけど、狙う役割がまったく違うピヨ。\n日常管理は「今の仕事をミスなく安定して回す（維持・小改善）」ためのベースキャンプ、方針管理は「経営の重要課題に絞って大きく変える（ブレークスルー）」ための登山アタックピヨね。\n日常管理がグラグラなまま方針管理だけ増やすと、現場がパンクしてどちらも失敗するピヨよ。",
        "points": [
          "維持の日常・変革の方針：定常業務の安定は日常管理、重点テーマの突破は方針管理と役割を明確に分ける。",
          "管理項目の絞り込み：すべてを方針テーマにせず、日常の異常をすぐ検知できる管理項目を整えておく。"
        ],
        "questionFigure": {
          "asset": "daily-management-q2",
          "alt": "全部まとめて管理？"
        },
        "answerFigure": {
          "asset": "daily-management-a2",
          "alt": "土台と変革を分ける！　日常管理を土台に、方針管理で重要課題を突破する"
        }
      }
    ],
    "quizzes": [
      {
        "question": "日常管理における「SDCAサイクル」の「S」が表す活動はどれか？",
        "choices": [
          "作業手順や管理基準を定め、守るべき標準を明確にすること（Standardize）",
          "経営トップが次年度の重点戦略テーマを選定すること（Strategy）",
          "顧客満足度アンケートを集計して市場動向を分析すること（Survey）"
        ],
        "answerIndex": 0,
        "explanation": "SDCAのSはStandardize（標準化）です。まず標準を定めて実行（D）・確認（C）・異常処置（A）を回すことで、日々の業務水準を安定させます。"
      },
      {
        "question": "方針管理と日常管理の役割分担として最も適切な組み合わせはどれか？",
        "choices": [
          "方針管理は日々の定常作業を維持し、日常管理は中長期の経営戦略を立案する",
          "方針管理は重点課題の突破を担い、日常管理は定常業務の維持と異常処置を担う",
          "方針管理は製造現場のみが実施し、日常管理は経営層のみが実施する"
        ],
        "answerIndex": 1,
        "explanation": "TQMでは、定常業務を安定維持する「日常管理」と、重点課題に集中してブレークスルーを狙う「方針管理」を車の両輪として使い分けます。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-045"
      ],
      "extensions": [
        "hoshin-kanri"
      ]
    }
  }
};
