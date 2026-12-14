export default {
  "id": "term-206",
  "featuredOnMap": true,
  "title": "経済的発注量（EOQ）",
  "href": "/guides/engineer/eoq",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": ["logistics", "management"],
  "summary": "「こまめに買うと手間賃がかさむ、まとめ買いすると倉庫代がかさむ」――2つのコストがちょうど釣り合って一番安くなる発注数。",
  "registeredOn": "2026-12-03",
  "number": 206,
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
      "Economic Order Quantity"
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
      "id": "periodic-review",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-025",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "経済的発注量（EOQ）",
    "english": "Economic Order Quantity",
    "formalDefinition": "一定期間の需要量が安定している前提のもとで、「1回あたりの発注にかかる費用（発注費）」と「在庫を持ち続ける費用（在庫保管費）」の合計（年間総在庫費用）を最小にする最適な1回あたり発注量。公式は $Q^* = \\sqrt{\\frac{2DS}{H}}$ で表される。",
    "definitionSource": "JIS Z 8141（生産管理用語）／Harris（1913）経済的発注量モデル",
    "plainSummary": "「こまめに買うと手間賃がかさむ、まとめ買いすると倉庫代がかさむ」――2つのコストがちょうど釣り合って一番安くなる発注数。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "sme-consultant" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "eoq-concept",
      "lead": "EOQ（経済的発注量）のコスト交点グラフ"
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
            "label": "定期発注方式",
            "href": "/guides/engineer/periodic-review"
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
            "label": "在庫回転率",
            "href": "/guides/engineer/inventory-turnover"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：発注回数を減らせば減らすほど、在庫コストは安くなるのか？",
        "cueQuestion": "毎回発注書を作ってトラックを呼ぶ手間がもったいないから、1年分をドカンと1回でまとめ買いすれば一番安いキュ？",
        "questionConclusion": "まとめ買いすると倉庫の保管費が爆発する",
        "aiAnswer": "まとめ買いは、倉庫代や劣化などの保管コストが大きく膨らむピヨ！\n逆に小口すぎると発注費がかさむため、2つのコストが釣り合う点（EOQ）が最安になるピヨ。",
        "points": [
          "2つの費用のトレードオフ：発注量を増やすと発注費は減るが、平均在庫が増えて保管費が膨らむ。",
          "交点＝最小コスト：EOQのとき、年間発注費と年間在庫保管費はちょうど等しくなる。"
        ],
        "questionFigure": {
          "asset": "eoq-q1",
          "alt": "年1回なら発注費タダ同然？"
        },
        "answerFigure": {
          "asset": "eoq-a1",
          "alt": "発注費＝保管費の交点が最安！　発注費と保管費が釣り合う交点が総費用最小のEOQ"
        }
      },
      {
        "perspective": "視点2：計算したEOQから少しズレたら、コストは激増してしまうのか？",
        "cueQuestion": "EOQが「1,000個」って計算されたけど、取引先のダンボールが1箱300個入りで割り切れないキュ！900個や1,200個に丸めたら大損キュ？",
        "questionConclusion": "EOQ付近の総費用カーブは意外と平らで頑健",
        "aiAnswer": "実はEOQの総費用カーブの底は、鋭いV字じゃなくて「お皿の底のようにゆるやかなU字」になっているピヨ！\n試しに1,000個の代わりに20%多い1,200個（1箱300個×4箱）にしても、年間総費用は10万円から約10万1,700円（＋1.7%程度）しか増えないピヨね。\nだから現場ではEOQを「絶対の数字」ではなく目安にして、パレット単位や箱入り数にキリの良く丸めて使うのがプロの実務ピヨよ。",
        "points": [
          "EOQの頑健性（ロバスト性）：最適点から多少前後しても総費用の増加はごく小さいため、実務上のロット単位に柔軟に調整できる。",
          "前提条件の意識：需要の急変・数量割引・賞味期限がある場合は、EOQの数式そのままではなく実態に合わせて補正する。"
        ],
        "questionFigure": {
          "asset": "eoq-q2",
          "alt": "1個でもズレたら大損？"
        },
        "answerFigure": {
          "asset": "eoq-a2",
          "alt": "±20%なら総費用はほぼ同じ！　EOQ付近はコスト変動が緩やかなため箱・パレット単位で丸めて使える"
        }
      }
    ],
    "quizzes": [
      {
        "question": "経済的発注量（EOQ）で発注しているとき、年間発注費と年間在庫保管費の関係はどうなっているか？",
        "choices": [
          "年間発注費が年間在庫保管費の2倍になっている",
          "年間発注費と年間在庫保管費がちょうど等しくなっている",
          "年間在庫保管費がほぼゼロになっている"
        ],
        "answerIndex": 1,
        "explanation": "EOQは右下がりの年間発注費曲線と右上がりの年間在庫保管費直線が交わる点（両者が等しくなる点）で総費用が最小になります。"
      },
      {
        "question": "年間需要量 10,000個、1回あたり発注費 5,000円、1個あたり年間保管費 100円のとき、経済的発注量（EOQ）はいくつか？",
        "choices": [
          "500個",
          "1,000個",
          "2,000個"
        ],
        "answerIndex": 1,
        "explanation": "公式 $\\sqrt{2 \\times D \\times S / H}$ に代入すると、$\\sqrt{2 \\times 10,000 \\times 5,000 / 100} = \\sqrt{1,000,000} = 1,000$ 個となります。このとき発注費5万円＋保管費5万円＝総費用10万円で最小です。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-024"
      ],
      "extensions": [
        "reorder-point",
        "periodic-review",
        "term-025"
      ]
    },
    "inventory": {
      "kind": "eoq",
      "guide": "年間需要 10,000個・発注費 5,000円/回・年間保管費 100円/個 を基準に、発注量を変えたときの総費用の違いを比べられます。"
    },
    "tableHeadings": [
      "指標・方式",
      "決めるもの",
      "主な入力要素",
      "実務での使いどころ"
    ],
    "comparison": [
      [
        "経済的発注量（EOQ）",
        "1回にいくつ発注するか（最適発注量）",
        "年間需要量・発注費・保管費",
        "定量発注方式と組み合わせて総コストを最小化",
        "/guides/engineer/eoq"
      ],
      [
        "定量発注方式（発注点方式）",
        "在庫が一定水準を下回ったタイミングで毎回決まった量を発注する方式",
        "1日需要量・リードタイム・安全在庫",
        "需要が安定したB・C品目や汎用部品の自動補充",
        "/guides/engineer/reorder-point"
      ],
      [
        "定期発注方式",
        "決まった周期で今回いくつ発注するか",
        "発注間隔・リードタイム・予測需要・現在在庫・発注残",
        "需要変動が大きい高単価A品目のきめ細かい管理",
        "/guides/engineer/periodic-review"
      ],
      [
        "在庫回転率",
        "在庫が年間何回入れ替わったか",
        "年間売上原価（出荷量）・平均在庫高",
        "在庫の滞留や資金効率を経営視点でモニタリング",
        "/guides/engineer/inventory-turnover"
      ]
    ]
  }
};
