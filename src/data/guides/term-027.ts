export default {
  "id": "term-027",
  "title": "ABC分析",
  "category": "production",
  "summary": "ABC分析を、重点品目を選び管理資源を集中するための在庫・購買・物流管理手法として整理します。",
  "domainId": "logistics",
  "secondaryDomains": ["production", "data"],
  "registeredOn": null,
  "href": "/guides/engineer/abc-analysis",
  "index": {
    "field": "production",
    "theme": "supply",
    "secondary": [
      "data"
    ],
    "themeTags": [
      "logistics",
      "methods"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "ABC分析"
    ]
  },
  "related": [
    {
      "id": "term-025",
      "role": "companion",
      "reason": "回転が遅い品目と金額上の重要品目を分けると、優先して在庫を見直せます。"
    },
    {
      "id": "term-028",
      "role": "companion",
      "reason": "どの単位で分類するかをそろえると、重点品目の選び方を再現できます。"
    },
    {
      "id": "term-029",
      "role": "companion",
      "reason": "重点品目を選んでから補充の責任を委ねると、管理資源を集中できます。"
    }
  ],
  "quiz": {
    "question": "年間使用金額でABC分析をするなら、まず何で品目を並べますか。",
    "choices": [
      "年間使用金額の大きい順",
      "商品名の五十音順",
      "棚の左から右の順"
    ],
    "answerIndex": 0,
    "explanation": "目的に合わせた重要度の指標を選び、上位に管理資源を配分します。"
  },
  "platform": {
    "format": "compact",
    "term": "ABC分析",
    "english": "ABC Analysis",
    "plainSummary": "ABC分析を、重点品目を選び管理資源を集中するための在庫・購買・物流管理手法として整理します。",
    "formalDefinition": "取り扱う製品・部品・顧客などを売上高や在庫金額、出庫頻度などの大きい順に並べ、累積構成比によって重要度の高い **Aランク**・中間の **Bランク**・低い **Cランク** の3グループに分けて管理のメリハリをつける重点管理手法（パレート分析の応用）。",
    "definitionComparisons": [
      [
        "一般的な区分目安",
        "Aランク（累積0〜70〜80%、品目数は全体の約1〜2割）／ Bランク（累積70〜90〜95%）／ Cランク（残りの5〜10%、品目数は全体の半数以上）。"
      ]
    ],
    "certifications": [],
    "diagram": {
      "kind": "illustration",
      "asset": "abc-analysis",
      "lead": "ABC区分パレート図",
      "alt": "降順棒グラフと累積構成比折れ線。A：厳密・毎日管理、B：定期管理、C：簡素・自動発注。"
    },
    "dialogue": [
      {
        "perspective": "視点1：現場・在庫管理の目線",
        "cueQuestion": "倉庫に部品が何千種類もあるのに、全部を毎日同じレベルで棚卸しして発注管理するのは大変すぎるキュ……！\n大事な部品だけしっかり見て、安いネジまで同じ手間をかける必要あるのかキュ？",
        "aiAnswer": "まさにその「全部を均等に頑張るムダ」をなくすのがABC分析ピヨ！\n金額や使用量の大きいAランク（全体の約2割の品目）で価値の約8割を占めることが多いから、Aランクは厳密に、逆にCランクはまとめ発注や簡易管理に割り切ることで、管理コストを下げながら欠品も防げるピヨ。",
        "points": [
          "「AもCも同じ発注ルール・同じ棚卸し頻度」は典型的な非効率です。ABCランクごとに発注方式（定期発注 vs 発注点方式）や保管場所を変えるのが実務の定石です。"
        ]
      },
      {
        "perspective": "視点2：経営・品目整理の目線",
        "cueQuestion": "じゃあ、金額が小さいCランクの部品は放置したり、全部廃止したりしても大丈夫キュ？",
        "aiAnswer": "ここが一番の落とし穴……じゃなくて要注意ポイントピヨ！金額は小さくても「これが1個ないと製品が完成しない重要部品」がCランクに混ざっていることがあるピヨ。\n金額ベースだけで切らず、欠品時の影響度やリードタイムも掛け合わせて「管理ランク」を決めるのがプロの目線ピヨ。",
        "points": [
          "出庫頻度・出荷量（F/S/N分析）や調達の難しさ（XYZ分析・クラルジックマトリクス）を組み合わせると、見落としのない在庫・購買ポートフォリオが組めます。"
        ]
      }
    ],
    "practice": [
      "在庫管理方式の使い分け：==Aランク品は定期発注や高頻度カウント==で在庫を絞り、Cランク品は発注点方式や二棚法（ツービン方式）で管理工数を大幅に省く。",
      "倉庫ロケーション最適化：出荷頻度の高いAランク品を==ピッキング動線の最短位置（ゴールデンゾーン）へ集約==し、作業時間と歩行距離を減らす。",
      "購買・コストダウン優先順位：購入金額の大きいAランク品目に==VE/VAや価格交渉・複数社購買を集中==し、効率よく原価を低減する。"
    ],
    "quizzes": [
      {
        "question": "在庫管理でABC分析を活用する主な目的として、最も適切なものはどれですか。",
        "choices": [
          "品目ごとの重要度や金額貢献度に応じて管理の手間や発注方式にメリハリをつけ、全体の効率を高める",
          "すべての品目をランク分けしたあと、価値が低いCランクの部品を理由を問わず即座にすべて廃棄する",
          "全品目を完全に同じ頻度・同じ厳しさで毎日棚卸しし、管理のばらつきをなくす"
        ],
        "answerIndex": 0,
        "explanation": "ABC分析は品目の重要度（累積構成比）によってA・B・Cに分類し、重要なAランクへ管理工数を集中してCランクを簡素化することで、管理効率と欠品防止を両立させます。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "QC七つ道具",
            "termId": "term-052"
          },
          {
            "label": "SKU管理",
            "termId": "term-028"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "ABC分析",
            "termId": "term-027"
          },
          {
            "label": "在庫最適化",
            "termId": "term-024"
          },
          {
            "label": "在庫回転率",
            "termId": "term-025"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "EOQ",
            "termId": "term-206"
          },
          {
            "label": "VMI",
            "termId": "term-029"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "SCM",
            "termId": "term-020"
          },
          {
            "label": "デマンドドリブン",
            "termId": "term-102"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-052",
        "term-028"
      ],
      "extensions": [
        "term-206",
        "term-029",
        "term-020",
        "term-102"
      ]
    }
  }
};
