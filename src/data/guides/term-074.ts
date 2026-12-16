export default {
  "id": "term-074",
  "title": "FMEA",
  "featuredOnMap": true,
  "category": "quality",
  "summary": "FMEAを、故障モード、影響、原因、優先度評価、予防的品質保証の観点から整理します。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/engineer/fmea",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms",
      "risk"
    ],
    "processTags": [
      "design",
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "応用",
    "aliases": [
      "故障モード影響解析",
      "FMEA"
    ]
  },
  "related": [
    {
      "id": "term-003",
      "role": "companion",
      "reason": "狙った機能が失われる故障のしかたを考え、設計に対策を戻せます。"
    },
    {
      "id": "term-073",
      "role": "companion",
      "reason": "レビュー前に部品や作業ごとの故障を洗い出すと、未対策の項目が見えます。"
    },
    {
      "id": "term-075",
      "role": "companion",
      "reason": "部品の故障から影響を見るFMEAと、結果から原因をたどるFTAを使い分けられます。"
    },
    {
      "id": "term-076",
      "role": "companion",
      "reason": "性能が不安定になる条件を知ると、故障モードに対する設計上の予防策を選べます。"
    }
  ],
  "quiz": {
    "question": "FMEAでは最初にどんな問いを立てますか。",
    "choices": [
      "最終事故は一つの原因だけで起きるか",
      "設備の購入価格は平均いくらか",
      "各部品や工程がどんな形で故障し、その影響は何か"
    ],
    "answerIndex": 2,
    "explanation": "個々の故障のしかたから影響をたどり、優先して手を打つ対象を絞ります。"
  },
  "platform": {
    "format": "compact",
    "term": "FMEA（故障モード影響解析）",
    "english": "Failure Mode and Effects Analysis",
    "plainSummary": "FMEAを、故障モード、影響、原因、優先度評価、予防的品質保証の観点から整理します。",
    "formalDefinition": "設計段階や工程設計段階で、部品・工程ごとに「どんな壊れ方（故障モード）が起きうるか」を網羅的に洗い出し、影響の大きさ・起きやすさ・見つけにくさから優先順位をつけて未然防止策を打つ**ボトムアップ型**の信頼性解析手法（Failure Mode and Effects Analysis）。",
    "definitionComparisons": [
      [
        "評価指標",
        "従来は **RPN（危険優先数）＝ 重大度（S）× 発生度（O）× 検出度（D）** で優先順位を算出。近年（AIAG-VDA規格）では重大度を重視した **AP（アクション優先度：高・中・低）** の判定も主流。"
      ]
    ],
    "certifications": [],
    "diagram": {
      "kind": "illustration",
      "asset": "fmea-flow",
      "lead": "ボトムアップ型フロー図",
      "alt": "「部品・工程の故障モード（例：ネジ緩み・断線）」→「上位システム・顧客への影響」→「S・O・D（重大度・発生度・検出度）評価」→「設計変更・ポカヨケで未然防止」"
    },
    "dialogue": [
      {
        "perspective": "視点1：設計・現場の目線",
        "cueQuestion": "FMEAって、壊れた部品の修理履歴をエクセルにまとめる一覧表のことキュ？\nなんだか書く項目が多そうで、開発が終わってから作ればいい気がするキュ。",
        "aiAnswer": "壊れたあとじゃ遅くて、「作る前に壊れ方を想像して潰す」のがFMEAピヨ！\n図面や工程表の段階で「このボルトが緩んだら？」「このセンサーが断線したら？」と部品側から積み上げて弱点を見つけ、試作や量産の前に先手で手を打つボトムアップ解析ピヨ。",
        "points": [
          "量産後の設計変更や市場リコールは莫大な品質コストを生みます。開発初期のフロントローディングにFMEAを組み込むのが最も効果的です。"
        ]
      },
      {
        "perspective": "視点2：品質保証・優先順位の目線",
        "cueQuestion": "RPNの掛け算点数が一番高い項目から順番に対策すれば、それで完璧キュ？\n点数が高いほど危ないってことだから、わかりやすいキュ。",
        "aiAnswer": "合計点だけ見て「重大度が高い項目」を見落とすのが一番危ないピヨ！\nたとえば重大度が満点でも、めったに起きないから掛け算の合計が低く見えることがあるピヨ。安全や人命に関わる重大項目は、合計点に関係なく最優先で対策するのが現代の鉄則ピヨ。",
        "points": [
          "対策の優先度は「検査を増やす（検出度改善）」より、設計変更やフールプルーフ・フェールセーフで「発生度や重大度そのものを下げる」方が本質的です。"
        ]
      }
    ],
    "practice": [
      "設計FMEA（DFMEA）：新製品・構造変更のデザインレビュー前に、部品・機能の==潜在故障==を洗い出して安全設計へ反映する。",
      "工程FMEA（PFMEA）：新規ライン立ち上げや設備変更時に、誤組付け・加工不良リスクを抽出し、==ポカヨケや管理図の監視ポイント==を決める。",
      "過去トラ（再発防止）の資産化：市場クレームや工程不良の知見をFMEA表へ還流し、==次世代機種の標準チェック基盤==として使い回す。"
    ],
    "quizzes": [
      {
        "question": "FMEAの解析結果から対策の優先順位を決める際、実務上もっとも重視すべき考え方として適切なものはどれですか。",
        "choices": [
          "合計点だけでなく、発生したときの重大度が極めて高い項目を最優先で対策する",
          "発生しやすく見つけにくい項目だけを対策し、めったに起きない重大事故は後回しにする",
          "量産が始まってから実際に市場で故障した部品だけを表に記録し、次回機種に活かす"
        ],
        "answerIndex": 0,
        "explanation": "RPNの合計点だけで機械的に並べると、発生頻度が低い重大リスクを見落とす恐れがあります。重大度が高い項目は最優先で設計対策や安全機構を組み込みます。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "信頼性",
            "termId": "term-009"
          },
          {
            "label": "デザインレビュー",
            "termId": "term-073"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "FMEA（故障モード影響解析）",
            "termId": "term-074"
          },
          {
            "label": "FTA",
            "termId": "term-075"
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
            "label": "フェールセーフ",
            "termId": "fail-safe"
          },
          {
            "label": "品質コスト",
            "termId": "cost-of-quality"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "QFD",
            "termId": "term-004"
          },
          {
            "label": "TQM",
            "termId": "term-255"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-009",
        "term-073"
      ],
      "extensions": [
        "fail-safe",
        "cost-of-quality",
        "term-004",
        "term-255"
      ]
    }
  }
};
