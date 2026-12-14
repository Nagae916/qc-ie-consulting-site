export default {
  "id": "cycle-counting",
  "title": "循環棚卸（サイクルカウント）",
  "href": "/guides/engineer/cycle-counting",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": ["production"],
  "registeredOn": "2026-12-09",
  "number": 214,
  "summary": "期末に工場を丸ごと止めて全員で徹夜する「一斉大掃除」ではなく、毎日の通常業務の合間に少しずつ棚をチェックしていく「こまめな毎日掃除」。",
  "unified_group": "在庫管理・発注理論",
  "index": {
    "field": "production",
    "theme": "supply",
    "secondary": [],
    "themeTags": [
      "logistics"
    ],
    "processTags": [
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Cycle Counting"
    ]
  },
  "related": [
    {
      "id": "term-027",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-030",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "循環棚卸（サイクルカウント）",
    "english": "Cycle Counting",
    "formalDefinition": "倉庫や工場の稼働を止めて全品目を一度に数える「一斉棚卸」に対し、品目を重要度（ABC分類など）やエリア別にグループ分けし、日常業務の中で計画的に少しずつローテーションで実地棚卸を行い続ける在庫精度維持手法。",
    "definitionSource": "ビジネス・キャリア検定（ロジスティクス管理／生産管理オペレーション）の棚卸管理に基づく。",
    "plainSummary": "期末に工場を丸ごと止めて全員で徹夜する「一斉大掃除」ではなく、毎日の通常業務の合間に少しずつ棚をチェックしていく「こまめな毎日掃除」。重要品目は毎月、細かい部品は半年に1回とメリハリをつけて、いつでも在庫データを正確に保てます。",
    "certifications": [
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "cycle-counting-concept",
      "lead": "循環棚卸（サイクルカウント）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "現品管理（先入先出・ロケーション）",
            "termId": "physical-inventory-control"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "ABC分析",
            "termId": "term-027"
          },
          {
            "label": "WMS",
            "termId": "term-030"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「一斉棚卸の方が1回で終わるから楽」という落とし穴",
        "cueQuestion": "毎日ちまちま数える循環棚卸って面倒くさそう。決算のときに1日だけ倉庫を止めて一気に数える方が効率的じゃない？",
        "aiAnswer": "一斉棚卸は出荷を止める機会損失が大きいうえ、慣れていない応援スタッフも動員するから数え間違いが起きやすいんだ。しかも半年前・1年前のズレの原因なんて誰も覚えていないから、数字を合わせるだけで終わり、翌週からまたズレ始めてしまうんだよ。",
        "questionConclusion": "年1回では誤差の原因が迷宮入り",
        "points": [
          "一斉棚卸は操業停止コストが大きく、過去の差異原因が追えないため、帳簿合わせに終始して在庫精度が改善しにくい。",
          "循環棚卸は稼働を止めずに専任担当者が高頻度で数えるため、差異の原因を直近の履歴から特定して仕組みを直せる。"
        ],
        "questionFigure": {
          "asset": "cycle-counting-q1",
          "alt": "年1回まとめてやればラク！"
        },
        "answerFigure": {
          "asset": "cycle-counting-a1",
          "alt": "すぐ見つけるから原因も即特定！　早期発見と原因究明で精度が定着"
        }
      },
      {
        "perspective": "視点2：全部を同じ頻度で数えない——ABC分析との黄金コンビ",
        "cueQuestion": "循環棚卸って、倉庫にある1万種類の部品を全部毎月数えなきゃいけないの？それじゃ人手が足りないよ！",
        "aiAnswer": "だからこそABC分析と組み合わせるんだよ！売上や出庫頻度が高いA品目は毎月（または週次）、B品目は四半期に1回、単価が安くて点数が多いC品目は半年〜年1回とメリハリをつけるんだ。こうすれば少ない工数で、経営へのインパクトが大きい在庫の精度を劇的に高められるよ。",
        "questionConclusion": "一律頻度では工数が破綻する",
        "points": [
          "循環棚卸は全品目を均等に数えるのではなく、ABC分析や入出庫頻度に応じてカウント周期にメリハリをつけるのが鉄則。",
          "WMS（倉庫管理システム）と連携させ、「在庫がゼロになったタイミング」や「特定回数出庫したタイミング」で自動指示を出す運用も非常に効果的。"
        ],
        "questionFigure": {
          "asset": "cycle-counting-q2",
          "alt": "全部毎月なんて絶対ムリ！"
        },
        "answerFigure": {
          "asset": "cycle-counting-a2",
          "alt": "重要度別に頻度にメリハリをつける！　ABC連動で最小工数・最大精度"
        }
      }
    ],
    "quizzes": [
      {
        "question": "一斉棚卸と比べたときの、循環棚卸（サイクルカウント）の最大のメリットはどれか。",
        "choices": [
          "倉庫や工場の稼働を止めずに高い在庫精度を維持でき、帳簿との差異原因も早期に特定・改善しやすい点",
          "年に1回だけ全社員を動員して作業するため、日常の在庫管理ルールを一切決めなくてよい点",
          "実物を数えずにシステム上の理論在庫だけを信じるため、カウント作業をゼロにできる点"
        ],
        "answerIndex": 0,
        "explanation": "循環棚卸は通常業務と並行して計画的にカウントを行うため、操業停止を防ぎつつ、差異が生じた直後に原因を追究して再発防止につなげられます。"
      },
      {
        "question": "循環棚卸を限られた人員で効率よく運用するための設計方法として、最も適切なものはどれか。",
        "choices": [
          "ABC分析や出庫頻度にもとづき、重要度が高いA品目は高頻度、C品目は低頻度とカウント周期にメリハリをつける",
          "単価や重要度に関係なく、すべての品目を毎日欠かさず全数カウントする",
          "数えやすい大型商品だけをカウントし、細かい部品や主力商品は一切数えない"
        ],
        "answerIndex": 0,
        "explanation": "重要度や動きの激しい品目に工数を集中させることで、少ない負担で全体の在庫精度と欠品防止効果を最大化できます。"
      }
    ],
    "related": {
      "prerequisites": [],
      "extensions": [
        "term-027",
        "term-030"
      ]
    }
  }
};
