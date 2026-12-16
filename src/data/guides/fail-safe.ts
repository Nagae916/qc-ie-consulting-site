export default {
  "id": "fail-safe",
  "title": "フェールセーフ",
  "href": "/guides/qc/fail-safe",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [
    "csr"
  ],
  "registeredOn": "2026-12-16",
  "number": 503,
  "summary": "設備・製品・システムに故障、停電、異常が発生することを前提とし、万一壊れたとしても人や周囲に危険が及ばない「安全な側」へ自動的に移行・停止するように設計する考え方。",
  "unified_group": "信頼性・安全設計・FMEA/FTA",
  "index": {
    "field": "quality",
    "theme": "reliability",
    "secondary": [],
    "themeTags": [
      "risk",
      "methods"
    ],
    "processTags": [
      "design"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Fail Safe",
      "フェイルセーフ"
    ]
  },
  "related": [
    {
      "id": "term-009",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "fool-proof",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-011",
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
    "term": "フェールセーフ",
    "english": "Fail Safe",
    "plainSummary": "フェールセーフ＝機械やシステムが壊れても安全側に倒す",
    "formalDefinition": "設備・製品・システムに故障、停電、異常が発生することを前提とし、万一壊れたとしても人や周囲に危険が及ばない「安全な側」へ自動的に移行・停止するように設計する考え方（Fail Safe）。",
    "definitionComparisons": [
      [
        "押さえる対比",
        "「フールプルーフ＝人の誤操作を起こさせない」「フェールセーフ＝機械やシステムが壊れても安全側に倒す」「フェールソフト＝一部が故障しても機能を縮小して継続する」。"
      ]
    ],
    "certifications": [],
    "diagram": {
      "kind": "illustration",
      "asset": "fail-safe",
      "lead": "通常運転 → 故障・停電発生 → 自動で安全側へ移行",
      "alt": "故障・停電発生 → 自動で安全側へ移行（踏切遮断機が重力で下りる／安全弁が圧力を逃がす／加工機が緊急停止する）。フールプルーフ（誤操作を防ぐ）vs フェールセーフ（壊れても安全側へ）"
    },
    "dialogue": [
      {
        "perspective": "視点1：安全・現場の目線",
        "cueQuestion": "機械が壊れないように頑丈に作ればいいだけじゃないのキュ？\nわざわざ「壊れたあと」のことまで設計しておく必要があるのかキュ。",
        "aiAnswer": "どんなに頑丈な機械でも、停電や部品劣化で壊れる確率はゼロにならないピヨ！\nフェールセーフは「いつかは壊れる」前提で、壊れた瞬間に安全な側へ倒れる設計ピヨ。たとえば停電したら踏切の遮断機が自動で下りるのも、安全な側（通行止め）へ倒す工夫ピヨ。",
        "points": [
          "安全設計では「壊れないこと」と同じくらい「どう壊れるか（壊れ方の設計）」が重要です。"
        ]
      },
      {
        "perspective": "視点2：設計・リスク管理の目線",
        "cueQuestion": "フールプルーフと名前が似ていて、試験や会議でどっちがどっちか混乱しそうキュ。\n一言でどう見分ければいいキュ？",
        "aiAnswer": "「人のうっかりを防ぐ」のがフールプルーフ、「機械の故障に備える」のがフェールセーフピヨ！\n現場では片方だけでは不十分だから、誤操作を封じる仕組みと、故障時に安全停止する仕組みを二段構えで組み込むのが鉄則ピヨ。",
        "points": [
          "安全を最優先するフェールセーフと、一部停止でも最低限の稼働を続けるフェールソフト（BCP・レジリエンス文脈）の使い分けも実務では重要です。"
        ]
      }
    ],
    "practice": [
      "設備・機械の安全設計：非常停止ボタン、安全扉のインターロック、圧力上昇時の安全弁など、異常時に自動で==危険エネルギーを遮断==する設計。",
      "インフラ・制御システムの信頼性設計：通信断やセンサー故障時に「異常なし」と誤認させず、==自動で停止・警報側へ倒れる==論理設計。",
      "FMEA・リスクアセスメントへの組み込み：故障モードごとの==重大度を評価==し、重大災害につながる箇所へフェールセーフ機構を優先配置する。"
    ],
    "quizzes": [
      {
        "question": "フェールセーフの設計思想を正しく表しているものはどれですか。",
        "choices": [
          "装置や電源に故障が起きても、危険ではなく安全な状態へ自動で移行するようにしておく",
          "作業者が誤ったボタンを押せないように、カバーや専用形状で操作ミス自体を封じる",
          "故障が起きても生産ラインを一切止めず、そのまま通常速度で運転を続けさせる"
        ],
        "answerIndex": 0,
        "explanation": "フェールセーフは故障や異常の発生を前提に、自動で安全な状態（停止・遮断など）へ移行させる設計思想です。誤操作を防ぐのはフールプルーフです。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "信頼性",
            "termId": "term-009"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "フェールセーフ",
            "termId": "fail-safe"
          },
          {
            "label": "フールプルーフ",
            "termId": "fool-proof"
          },
          {
            "label": "MTBF",
            "termId": "term-011"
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
            "label": "FTA",
            "termId": "term-075"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "BCP",
            "termId": "term-087"
          },
          {
            "label": "レジリエンス",
            "termId": "term-086"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-009"
      ],
      "extensions": [
        "term-074",
        "term-075",
        "term-087",
        "term-086"
      ]
    }
  }
};
