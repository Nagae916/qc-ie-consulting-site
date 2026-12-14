export default {
  "id": "reorder-point",
  "title": "定量発注方式（発注点方式）",
  "href": "/guides/engineer/reorder-point",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": ["logistics"],
  "summary": "「残りが〇個を切ったら、決まった量を自動で注文する」――手間が少なく続けやすい定番の補充ルール。",
  "registeredOn": "2026-12-03",
  "number": 207,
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
      "Reorder Point System (Fixed-Order Quantity)"
    ]
  },
  "related": [
    {
      "id": "term-024",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "periodic-review",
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
    "term": "定量発注方式（発注点方式）",
    "english": "Reorder Point System (Fixed-Order Quantity)",
    "formalDefinition": "在庫量があらかじめ定めた基準値（発注点）まで減ったタイミングで、毎回決まった量（定量：通常は経済的発注量など）を発注する在庫管理方式。発注タイミングは需要速度に応じて変動し、発注量は一定である。",
    "definitionSource": "JIS Z 8141（生産管理用語）／中小企業診断士・ビジネスキャリア検定標準テキスト",
    "plainSummary": "「残りが〇個を切ったら、決まった量を自動で注文する」――手間が少なく続けやすい定番の補充ルール。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "sme-consultant" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "reorder-point-concept",
      "lead": "定量発注方式のノコギリ波（在庫推移図）"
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
            "label": "定期発注方式",
            "href": "/guides/engineer/periodic-review"
          },
          {
            "label": "経済的発注量（EOQ）",
            "href": "/guides/engineer/eoq"
          },
          {
            "label": "安全在庫（準備中）"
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
        "perspective": "視点1：発注点は「安全在庫と同じ数」にしておけばいいのか？",
        "cueQuestion": "安全在庫が40個あるなら、在庫が40個になったタイミングで発注すれば欠品しないキュ？",
        "questionConclusion": "届くまでの待ち時間（リードタイム）中に欠品する",
        "aiAnswer": "発注ボタンを押しても、商品が瞬間移動して届くわけじゃないピヨ！\n例えば毎日20個売れて届くのに5日かかるなら、待っている間に100個も減ってしまうピヨね。\nだから発注点は「リードタイム中に売れる分（20個×5日＝100個）」に「安全在庫（40個）」を足した**140個**に設定しないと、届く前に必ず棚が空になるピヨよ。",
        "points": [
          "発注点の基本構造：注文から納品までの消費量（平均需要×リードタイム）に、ブレへの備え（安全在庫）を上乗せして決める。",
          "リードタイム短縮の効果：調達日数を縮めるほど発注点も安全在庫も下げられ、運転資金を軽くできる。"
        ],
        "questionFigure": {
          "asset": "reorder-point-q1",
          "alt": "40個になってから発注？"
        },
        "answerFigure": {
          "asset": "reorder-point-a1",
          "alt": "待ち時間の消費分を足す！　発注点は「リードタイム中需要＋安全在庫」で決める"
        }
      },
      {
        "perspective": "視点2：定量発注方式は、売れ行きが急変する季節商品にもそのまま使えるか？",
        "cueQuestion": "定量発注方式って毎回同じ量を頼むだけだからラクチンキュ！夏だけ10倍売れる季節商品もこれで完全自動化しようキュ！",
        "questionConclusion": "需要が急変する品目では欠品と過剰在庫を繰り返す",
        "aiAnswer": "固定のルールで回せるのが定量発注の強みだけど、逆に「需要の急増や急減」を先読みして発注量を変えることはできないピヨ！\n夏のピーク前に発注点を上げないと一気に欠品するし、夏が終わってからも同じ量を頼み続ければ売れ残りが山積みになるピヨね。\nだからABC分析で品目を分け、需要が安定したB・C品目は定量発注、変動が大きい高単価A品目は「定期発注方式」と使い分けるのが定石ピヨよ。",
        "points": [
          "管理コストの低さ：在庫が発注点を下回ったかだけ監視すればよいため、品目数が多い汎用部品や消耗品に最適。",
          "発注点の定期見直し：安定品目であっても、需要トレンドや調達リードタイムが変わったら発注点を更新する。"
        ],
        "questionFigure": {
          "asset": "reorder-point-q2",
          "alt": "季節商品も自動発注でOK？"
        },
        "answerFigure": {
          "asset": "reorder-point-a2",
          "alt": "需要変動が大きい品は苦手！　定量発注は安定需要向け、変動大の品目は定期発注へ"
        }
      }
    ],
    "quizzes": [
      {
        "question": "1日平均需要 20個、調達リードタイム 5日、安全在庫 40個の製品において、定量発注方式の「発注点」はいくつか？",
        "choices": [
          "60個",
          "100個",
          "140個"
        ],
        "answerIndex": 2,
        "explanation": "発注点は「平均需要 × リードタイム ＋ 安全在庫」で求めます。$20 \\times 5 + 40 = 140$ 個となった時点で発注します。"
      },
      {
        "question": "定量発注方式（発注点方式）が最も適している品目の特徴はどれか？",
        "choices": [
          "需要が比較的安定しており、管理工数を抑えたいB・Cランク品目",
          "季節変動や特需が激しく、単価も非常に高いAランク品目",
          "1回きりの特注品で、二度とリピート発注が発生しない品目"
        ],
        "answerIndex": 0,
        "explanation": "定量発注方式は毎回同じ量を発注するシンプルなルールのため、需要が安定した汎用部品やB・C品目の省力管理に向いています。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-024"
      ],
      "extensions": [
        "periodic-review",
        "term-206",
        "term-027"
      ]
    },
    "inventory": {
      "kind": "reorder-point",
      "guide": "1日平均需要 20個・調達リードタイム 5日・安全在庫 40個 を基準に、条件が変わると「発注点」がどう動くか比べられます。"
    },
    "tableHeadings": [
      "方式・指標",
      "発注タイミング",
      "発注量",
      "向いている品目"
    ],
    "comparison": [
      [
        "定量発注方式（発注点方式）",
        "不定期（発注点を割った時）",
        "毎回一定（定量）",
        "需要が安定したB・C品目・汎用部品",
        "/guides/engineer/reorder-point"
      ],
      [
        "定期発注方式",
        "毎回一定（定期）",
        "毎回計算（変動）",
        "単価が高く需要変動が大きいA品目",
        "/guides/engineer/periodic-review"
      ],
      [
        "経済的発注量（EOQ）",
        "定量発注と併用",
        "総費用最小の最適量",
        "発注費と保管費のバランス最適化",
        "/guides/engineer/eoq"
      ],
      [
        "ABC分析",
        "重要度ランク分けの基準",
        "ランク別に方式を割当",
        "A品目＝定期、B・C品目＝定量へ仕分け",
        "/guides/engineer/abc-analysis"
      ]
    ]
  }
};
