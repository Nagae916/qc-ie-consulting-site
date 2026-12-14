export default {
  "id": "hoshin-kanri",
  "title": "方針管理",
  "href": "/guides/engineer/hoshin-kanri",
  "category": "quality",
  "domainId": "management",
  "secondaryDomains": ["design-qa"],
  "summary": "社長の目標をそのまま現場へ丸投げせず、上位の「ねらい」と現場の「実行案」をキャッチボールで擦り合わせて組織全体を同じ方向へ動かす仕組み。",
  "registeredOn": "2026-12-03",
  "number": 256,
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
      "Policy Management (Hoshin Kanri)"
    ]
  },
  "related": [
    {
      "id": "term-255",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "daily-management",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-066",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-064",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "方針管理",
    "english": "Policy Management (Hoshin Kanri)",
    "formalDefinition": "経営理念や中長期計画に基づき、トップが年度方針（目標と方策）を打ち出し、各階層との双方向の対話（キャッチボール）を通じて部門・現場の具体的な実施計画へ展開し、PDCAサイクルで達成と改善を図る全社的なマネジメント手法。",
    "definitionSource": "JIS Q 9023:2018「方針管理の指針」／日本品質管理学会（JSQC）",
    "plainSummary": "社長の目標をそのまま現場へ丸投げせず、上位の「ねらい」と現場の「実行案」をキャッチボールで擦り合わせて組織全体を同じ方向へ動かす仕組み。",
    "certifications": [
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "hoshin-kanri-concept",
      "lead": "方針展開とキャッチボールの構造"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "TQM（総合的品質管理）",
            "href": "/guides/engineer/tqm"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "日常管理（SDCAとPDCA）",
            "href": "/guides/qc/daily-management"
          },
          {
            "label": "バランススコアカード",
            "href": "/guides/engineer/balanced-scorecard"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "KPIマネジメント",
            "href": "/guides/engineer/kpi-management"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：上からの押し付け（ノルマ配布）になっていないか？",
        "cueQuestion": "方針管理って、社長が決めた高い目標数字を、部長・課長・現場へと順番に割り振る「ノルマ配り」のことキュ？",
        "questionConclusion": "一方通行の割り振りだと現場は動けない",
        "aiAnswer": "数字を上から降ろすだけだと、ただの押し付けになって現場が疲弊するだけピヨ。\n方針管理の肝は「キャッチボール」にあり、上位が「なぜこの目標なのか（ねらい）」を示し、下位が「現場ならこの方策でここまでできる」と打ち返して合意を作るピヨね。\n目標の数字だけでなく、達成するための「方策（やり方）」とセットで展開するのがポイントピヨよ。",
        "points": [
          "目標と方策のセット展開：数字（目標）だけを割り振らず、どう達成するか（方策）まで具体化して展開する。",
          "双方向のキャッチボール：現場の制約やアイデアを上位へ打ち返し、納得感のある実行計画へ練り上げる。"
        ],
        "questionFigure": {
          "asset": "hoshin-kanri-q1",
          "alt": "数字だけ降りてくる…"
        },
        "answerFigure": {
          "asset": "hoshin-kanri-a1",
          "alt": "方策とセットで合意！　キャッチボールで「目標と方策」をすり合わせる"
        }
      },
      {
        "perspective": "視点2：年度末に「達成したか」だけ確認すれば十分か？",
        "cueQuestion": "年度初めにしっかりキャッチボールして方針書を作ったなら、あとは年度末に結果だけチェックすれば完璧キュ！",
        "questionConclusion": "年度末だけでは手遅れになる",
        "aiAnswer": "年度末に未達と分かっても、もう取り返しがつかないピヨ。\n方針管理では四半期や月次で「社長診断」や中間レビューを行い、結果だけでなく「方策が計画通り進んでいるか（プロセス）」を点検するピヨね。\nズレが見つかったら早めに手を打って軌道修正するから、組織の実行力そのものが鍛えられるピヨよ。",
        "points": [
          "プロセス重視の定期点検：結果の成否だけでなく、決めた方策が機能しているかを期中に確認する。",
          "トップ診断による支援：未達の責任追及ではなく、障害を取り除き次の一手を打つ場として活用する。"
        ],
        "questionFigure": {
          "asset": "hoshin-kanri-q2",
          "alt": "3月まで放置でいい？"
        },
        "answerFigure": {
          "asset": "hoshin-kanri-a2",
          "alt": "途中で方策を軌道修正！　プロセスを定期点検し期中に軌道修正する"
        }
      }
    ],
    "quizzes": [
      {
        "question": "方針管理における「キャッチボール」の最も適切な説明はどれか？",
        "choices": [
          "上位が決めた数値目標を、そのまま各部署へ均等に配分すること",
          "上位のねらいと下位の実行案を双方向で擦り合わせ、目標と方策を合意すること",
          "現場から自由に提案された改善案を、経営方針とは無関係に実施すること"
        ],
        "answerIndex": 1,
        "explanation": "方針管理のキャッチボールは、トップダウンの「ねらい」とボトムアップの「実行案・現場制約」を往復させて納得解を作るプロセスです。Aは単なるノルマ押し付け、Cは方針との連動が切れた状態です。"
      },
      {
        "question": "方針管理の期中レビュー（診断）で確認すべき最も重要な対象はどれか？",
        "choices": [
          "年度末の最終的な売上や利益の確定数値",
          "方針達成に向けた方策の進捗とプロセスの妥当性",
          "過去3年間に発生した日常業務の作業時間"
        ],
        "answerIndex": 1,
        "explanation": "期中レビューでは結果が出る前に「決めた方策が計画通り進んでいるか、狙い通りの効果が出ているか（プロセス）」を点検し、早期に軌道修正を行います。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-255"
      ],
      "extensions": [
        "daily-management",
        "term-066",
        "term-064"
      ]
    }
  }
};
