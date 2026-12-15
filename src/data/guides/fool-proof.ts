export default {
  "id": "fool-proof",
  "title": "フールプルーフ",
  "href": "/guides/qc/fool-proof",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [
    "production"
  ],
  "registeredOn": "2026-12-16",
  "number": 502,
  "summary": "人がうっかり操作を誤ったり、手順を勘違いしたりしても、そもそも誤操作ができない、あるいは危険や不良につながらないように設計段階から仕組み化する考え方。",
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
      "Fool Proof",
      "ポカヨケ"
    ]
  },
  "related": [
    {
      "id": "term-045",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "fail-safe",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "five-whys",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-072",
      "role": "next",
      "reason": "応用・統合"
    }
  ],
  "platform": {
    "format": "compact",
    "term": "フールプルーフ",
    "english": "Fool Proof",
    "plainSummary": "人のミス自体を防ぐのがフールプルーフ、故障しても安全側に倒すのがフェールセーフ。",
    "formalDefinition": "人がうっかり操作を誤ったり、手順を勘違いしたりしても、そもそも誤操作ができない、あるいは危険や不良につながらないように設計段階から仕組み化する考え方（Fool Proof）。",
    "definitionComparisons": [
      [
        "押さえる対比",
        "製造現場の具体的な仕掛けは「ポカヨケ」とも呼ばれる。人のミス自体を防ぐのがフールプルーフ、故障しても安全側に倒すのがフェールセーフ。"
      ]
    ],
    "certifications": [],
    "diagram": {
      "kind": "illustration",
      "asset": "fool-proof",
      "lead": "注意喚起に頼る設計 vs フールプルーフ設計",
      "alt": "注意喚起に頼る設計（誤挿入が起きる）vs フールプルーフ設計（非対称形状・ガイドピンで物理的に逆差しできない）"
    },
    "dialogue": [
      {
        "perspective": "視点1：現場・作業者の目線",
        "cueQuestion": "うっかりミスを減らすなら、朝礼で注意喚起したりチェックリストを増やしたりするのが王道じゃないのキュ？\nベテランなら気をつければ防げる気がするキュ。",
        "aiAnswer": "「気をつける」は疲れたり急いだりした瞬間に必ず破られるピヨ！\nフールプルーフは、人の注意力に頼らず「そもそも間違えられない構造」を作る考え方ピヨ。USB端子や専用治具みたいに、逆向きでは物理的に入らない仕組みなら初心者でもミスゼロに近づくピヨ。",
        "points": [
          "ヒューマンエラー対策の原則は「人を責めず、仕組みを直す」ことです。注意喚起は最後の補助手段と考えましょう。"
        ]
      },
      {
        "perspective": "視点2：設計・品質保証の目線",
        "cueQuestion": "なるほどキュ！でも全部の工程にセンサーや専用治具を入れると、設備費がかさみそうキュ。\nどこから手をつけるのが現実的キュ？",
        "aiAnswer": "まずは設計段階の「形状の工夫」と、流出影響が大きい重要工程から攻めるピヨ！\n高価な検査装置をあと付けするより、部品のピン位置を非対称にするだけの設計変更ならコストほぼゼロで一生ミスを防げるピヨ。",
        "points": [
          "不良を検査で弾く（発見）より、設計や治具で起こさせない（予防）方が、品質コストも市場流出リスクも圧倒的に下がります。"
        ]
      }
    ],
    "practice": [
      "製品・治具の設計（DFM/DFA）：左右対称で誤組付けしやすい部品に==非対称ボスやガイドピン==を設け、正しい向きでしか組めない構造にする。",
      "設備・システム操作の誤操作防止：安全カバーを閉じないと起動しない==インターロック==や、危険操作の二段階確認を組み込む。",
      "再発防止策のレベルアップ：なぜなぜ分析で挙がったヒューマンエラー対策を「教育・注意徹底」から「==物理的なポカヨケ・フールプルーフ==」へ引き上げる。"
    ],
    "quizzes": [
      {
        "question": "製造現場や製品設計におけるフールプルーフの考え方として最も適切な事例はどれですか。",
        "choices": [
          "部品の向きを間違えると治具にセットできず、次の工程へ進めない形状にする",
          "誤組付けが起きやすい工程の正面に、大きな文字で注意喚起のポスターを貼る",
          "機械が故障して異常高温になったときに、電源を自動遮断して安全に停止させる"
        ],
        "answerIndex": 0,
        "explanation": "フールプルーフは人の誤操作や誤組付け自体を物理的・構造的に防ぐ考え方です。故障時に安全側へ停止させる仕組みはフェールセーフに該当します。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "標準化",
            "termId": "term-045"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "フールプルーフ",
            "termId": "fool-proof"
          },
          {
            "label": "フェールセーフ",
            "termId": "fail-safe"
          },
          {
            "label": "なぜなぜ分析",
            "termId": "five-whys"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "DFM/DFA",
            "termId": "term-072"
          },
          {
            "label": "FMEA",
            "termId": "term-074"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "信頼性",
            "termId": "term-009"
          },
          {
            "label": "是正処置",
            "termId": "term-015"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-045"
      ],
      "extensions": [
        "term-072",
        "term-074",
        "term-009",
        "term-015"
      ]
    }
  }
};
