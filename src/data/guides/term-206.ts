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
    "formalDefinition": "一定期間の需要量が安定している前提のもとで、「1回あたりの発注にかかる費用（発注費）」と「在庫を持ち続ける費用（在庫保管費）」の合計（年間総在庫費用）を最小にする最適な1回あたり発注量。最適発注量 $Q^* = \\sqrt{\\frac{2DS}{H}}$",
    "definitionSource": "JIS Z 8141（生産管理用語）／Harris（1913）経済的発注量モデル",
    "plainSummary": "「こまめに買うと手間賃がかさみ、まとめ買いすると倉庫代がかさむ」——2つのコストがちょうど釣り合って年間総費用が一番安くなる発注量。",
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
            "label": "安全在庫",
            "termId": "safety-stock"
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
        "perspective": "キューの疑問：まとめ買いすれば一番安い？",
        "cueQuestion": "毎回発注書を作ってトラックを呼ぶ手間がもったいないから、1年分をまとめて1回で注文すれば一番安くなるキュ？",
        "aiAnswer": "まとめ買いをすると、倉庫代や劣化・資金固定といった「年間在庫保管費」が大きく膨らんでしまうピヨ！\n逆に小口すぎると発注の手間（年間発注費）がかさむから、2つのコストがちょうど釣り合う「最適発注量 Q*（EOQ）」が年間トータルで一番安くなるピヨ。",
        "points": [
          "発注費と保管費は「あちらを立てればこちらが立つ」関係：1回の発注量を減らすと倉庫はスッキリしますが、発注書作成・検収・荷受け・輸送の手配回数が増えて「年間発注費」が膨らみます。逆にまとめ買いで発注回数を減らすと、今度は保管スペース・棚卸し・劣化・資金固定による「年間在庫保管費」が重くのしかかります。==EOQは、相反する2つのコストの合計が最小になるバランス点を数式で示す考え方==です。",
          "現場では「定量発注方式」とセットで使うと効果が高い：EOQが教えてくれるのは「1回あたり何個頼むか（発注量）」だけです。実務では、需要が比較的安定した汎用部品やB・C品目について、==「在庫が発注点を割ったら（タイミング）、EOQ分だけ自動で頼む（量）」という定量発注方式と組み合わせる==ことで、担当者の勘や属人化に頼らない再現性の高い発注運用が作れます。",
          "実務でそのまま当てはめてはいけない前提と現場での補正：EOQは「需要が一定」「リードタイムが一定」「単価（仕入価格）が一定」という理想条件を前提としています。そのため、季節変動が大きい商品、数量値引きが効く資材、消費期限や保管スペースに厳しい上限がある品目では、==計算値をそのまま使わず、パレット単位・最小ロット・保管上限などの現場制約で補正する==のが鉄則です。",
          "実は「最適点の前後」は総費用が大きく崩れにくい：グラフのU字曲線を見ると分かる通り、最適発注量 Q* の底の付近はカーブがなだらかです。つまり、==おおよその見積もりで計算して近くのキリが良いロット数（ケース単位等）に丸めても、年間総費用の悪化は小さく抑えられる==という実務上の強みがあります。"
        ]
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
        "explanation": "EOQは右下がりの年間発注費曲線と右上がりの年間在庫保管費直線が交わる点（両者が等しくなる点）で総費用が最小になるピヨ！"
      },
      {
        "question": "年間需要量 10,000個、1回あたり発注費 5,000円、1個あたり年間保管費 100円のとき、経済的発注量（EOQ）はいくつか？",
        "choices": [
          "500個",
          "1,000個",
          "2,000個"
        ],
        "answerIndex": 1,
        "explanation": "公式 $\\sqrt{2 \\times D \\times S / H}$ に代入すると、$\\sqrt{2 \\times 10,000 \\times 5,000 / 100}$ $= \\sqrt{1,000,000}$ $= 1,000$ 個となります。このとき発注費5万円＋保管費5万円＝総費用10万円で最小になるピヨ！"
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
