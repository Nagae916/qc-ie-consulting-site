export default {
  "id": "periodic-review",
  "title": "定期発注方式",
  "href": "/guides/engineer/periodic-review",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": ["logistics"],
  "summary": "「毎週〇曜日に棚を見て、売れ行き予測に合わせて今回頼む数を決め直す」――変動に強いきめ細かい補充ルール。",
  "registeredOn": "2026-12-03",
  "number": 208,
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
      "Periodic Review System (Fixed-Interval)"
    ]
  },
  "related": [
    {
      "id": "term-024",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "reorder-point",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-206",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-027",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "定期発注方式",
    "english": "Periodic Review System (Fixed-Interval)",
    "formalDefinition": "あらかじめ定めた一定の間隔（毎週月曜・毎月1日など）で在庫を確認し、次の納品までに必要な予想需要量と安全在庫から、現在の在庫と発注残を差し引いて「その都度、発注量を計算して発注する」在庫管理方式。",
    "definitionSource": "JIS Z 8141（生産管理用語）／中小企業診断士・ビジネスキャリア検定標準テキスト",
    "plainSummary": "「毎週〇曜日に棚を見て、売れ行き予測に合わせて今回頼む数を決め直す」――変動に強いきめ細かい補充ルール。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "sme-consultant" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "periodic-review-concept",
      "lead": "定期発注方式のノコギリ波（在庫推移図）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "在庫最適化",
            "href": "/guides/engineer/inventory-optimization"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "定量発注方式（発注点方式）",
            "href": "/guides/engineer/reorder-point"
          },
          {
            "label": "経済的発注量（EOQ）",
            "href": "/guides/engineer/eoq"
          },
          {
            "label": "需要予測（定性法・定量法）（準備中）"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "ABC分析",
            "href": "/guides/engineer/abc-analysis"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：定期発注の発注量計算で「発注残（入荷待ち）」を引き忘れるとどうなるか？",
        "cueQuestion": "今の倉庫にある在庫だけ数えて、足りない分を全部注文すればシンプルで分かりやすいキュ？",
        "questionConclusion": "入荷待ち（発注残）を忘れると二重発注になる",
        "aiAnswer": "前回頼んでまだ届いていない「発注残（輸送中の在庫）」を無視して注文すると、あとからドッと重複して届いて在庫が溢れてしまうピヨ！\nしかも定期発注では、次の発注日（$T$日）だけでなく、そこからさらに届くまでのリードタイム（$L$日）を足した**「$T＋L$ 日分」**を見込んで計算するのが鉄則ピヨね。\n「必要な $T+L$ 日分 ＋ 安全在庫 − 現在在庫 − 発注残」まで正確に差し引くピヨよ。",
        "points": [
          "カバー期間は $T+L$ 日：今回の発注で次の納品まで持たせる必要があるため、発注間隔 $T$ とリードタイム $L$ の合計期間を見込む。",
          "発注残の控除：倉庫の現在庫だけでなく、すでに発注済みの入荷予定数（発注残）を必ず差し引いて二重発注を防ぐ。"
        ],
        "questionFigure": {
          "asset": "periodic-review-q1",
          "alt": "目の前の在庫だけ見ればOK？"
        },
        "answerFigure": {
          "asset": "periodic-review-a1",
          "alt": "輸送中の60個も忘れず引く！　発注量は「(T+L)日分の需要＋安全在庫−現在在庫−発注残」"
        }
      },
      {
        "perspective": "視点2：変動に強いなら、全商品を「定期発注方式」に統一すべきか？",
        "cueQuestion": "定期発注方式は需要の変化にもすぐ合わせられるんだから、ネジ1本まで全品目を定期発注に統一すれば最強キュ？",
        "questionConclusion": "全品目に適用すると予測と発注の事務コストがパンクする",
        "aiAnswer": "定期発注は毎回「需要予測」と「発注量の再計算」をするから、管理の手間がすごく大きいピヨ！\nしかも次の発注日まで待っている間に予想外に売れるリスクもあるから、定量発注より安全在庫を少し多めに持つ必要があるピヨね。\nだからABC分析で「金額が大きく影響の大きいA品目だけ定期発注、安いB・C品目は定量発注」とメリハリをつけるのが現場の王道ピヨよ。",
        "points": [
          "管理工数とのバランス：毎回予測と計算が必要なため、在庫金額の大きい重点品目（A品目）に絞って導入する。",
          "まとめ配送の利点：同じ仕入先の複数品目を同じ発注日に揃えられるため、混載便による輸送費削減にも活かせる。"
        ],
        "questionFigure": {
          "asset": "periodic-review-q2",
          "alt": "全部まとめて定期発注？"
        },
        "answerFigure": {
          "asset": "periodic-review-a2",
          "alt": "ABC分析で使い分ける！　A品目は定期発注、B・C品目は定量発注でメリハリ管理"
        }
      }
    ],
    "quizzes": [
      {
        "question": "発注間隔 7日、調達リードタイム 3日、1日予想需要 20個、安全在庫 50個、現在在庫 100個、発注残 60個のとき、定期発注方式における今回の発注量はいくつか？",
        "choices": [
          "90個",
          "150個",
          "210個"
        ],
        "answerIndex": 0,
        "explanation": "カバー期間（$7+3=10$日）の予想需要は $20 \\times 10 = 200$個。これに安全在庫 50個を足した 250個から、現在在庫 100個と発注残 60個を差し引くと $250 - 100 - 60 = 90$個となります。"
      },
      {
        "question": "定期発注方式と定量発注方式の違いとして正しいものはどれか？",
        "choices": [
          "定期発注方式は発注間隔が一定で、発注量は毎回計算して変わる",
          "定期発注方式は発注量が毎回一定で、発注間隔が毎回変わる",
          "定期発注方式は需要予測を行わず、発注点を下回った瞬間だけ発注する"
        ],
        "answerIndex": 0,
        "explanation": "定期発注方式は「決まった周期（定期）で、その時の状況に合わせて発注量を都度計算する」方式です。BとCは定量発注方式の特徴です。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-024"
      ],
      "extensions": [
        "reorder-point",
        "term-206",
        "term-027"
      ]
    },
    "inventory": {
      "kind": "periodic-review",
      "guide": "発注間隔 7日・リードタイム 3日・安全在庫 50個（カバー期間10日）を基準に、現在在庫・発注残・需要予測で発注量がどう変わるか比べられます。"
    },
    "tableHeadings": [
      "方式・指標",
      "発注タイミング",
      "発注量",
      "管理コスト・特徴"
    ],
    "comparison": [
      [
        "定期発注方式",
        "毎回一定（定期）",
        "毎回計算（変動）",
        "需要予測の手間はかかるが、高単価A品目の変動対応に強い",
        "/guides/engineer/periodic-review"
      ],
      [
        "定量発注方式（発注点方式）",
        "不定期（発注点を割った時）",
        "毎回一定（定量）",
        "ルールが単純で省力化しやすい（B・C品目向き）",
        "/guides/engineer/reorder-point"
      ],
      [
        "経済的発注量（EOQ）",
        "定量発注と併用",
        "総費用最小の最適量",
        "発注費と保管費の合計を最小にする理論値",
        "/guides/engineer/eoq"
      ],
      [
        "ABC分析",
        "重要度ランク分けの基準",
        "ランク別に方式を割当",
        "売上・使用額上位のA品目に定期発注を集中適用",
        "/guides/engineer/abc-analysis"
      ]
    ]
  }
};
