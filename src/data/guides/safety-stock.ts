export default {
  "id": "safety-stock",
  "featuredOnMap": true,
  "title": "安全在庫",
  "href": "/guides/engineer/safety-stock",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": ["logistics", "data"],
  "registeredOn": "2026-12-07",
  "number": 209,
  "summary": "「いつもより急に注文が増えた！」「トラックが遅れた！」という不測の事態でもお店や工場を止めないための『お守り在庫』。",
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
      "Safety Stock"
    ]
  },
  "related": [
    {
      "id": "term-026",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "reorder-point",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-023",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-024",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "安全在庫",
    "english": "Safety Stock",
    "formalDefinition": "需要の予想外の急増や、仕入先からの納入遅れ（調達リードタイムのばらつき）によって欠品が発生するのを防ぐため、通常の平均消費量に加えてあらかじめ余分に保有しておくクッション在庫。",
    "definitionSource": "JIS Z 8141（生産管理用語）・ビジネス・キャリア検定（ロジスティクス管理）・中小企業診断士（運営管理）の在庫管理理論に基づく。",
    "plainSummary": "「いつもより急に注文が増えた！」「トラックが遅れた！」という不測の事態でもお店や工場を止めないための『お守り在庫』。少なすぎると欠品、多すぎると保管コスト地獄になるため、統計でちょうどいい量を計算します。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "sme-consultant" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "safety-stock-concept",
      "lead": "安全在庫"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "サービス率",
            "href": "/guides/engineer/service-level"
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
            "label": "リードタイム短縮",
            "href": "/guides/engineer/lead-time-reduction"
          },
          {
            "label": "在庫最適化",
            "href": "/guides/engineer/inventory-optimization"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「サービス率を95%から99.9%に少し上げるだけ」の罠",
        "cueQuestion": "欠品は絶対イヤだから、サービス率を95%から99.9%に4.9ポイントだけ上げようよ。在庫も5%くらい増えるだけでしょ？",
        "aiAnswer": "そこがいちばんの落とし穴！正規分布のすそ野はなだらかに伸びているから、安全係数kは95%で1.65、99%で2.33、99.9%では3.09に跳ね上がるんだ。つまり95%→99.9%にするだけで安全在庫は約1.9倍にも膨らむんだよ。",
        "questionConclusion": "残り数％の壁は在庫が激増する",
        "points": [
          "サービス率を95%→99%→99.9%と引き上げるほど、安全係数kは非線形に急上昇し、必要在庫と保管コストが跳ね上がる。",
          "全品目を一律99.9%にするのではなく、ABC分析や欠品時の影響度に応じて品目別にサービス率を設定する。"
        ],
        "questionFigure": {
          "asset": "safety-stock-q1",
          "alt": "たった数％上げるだけだし安心！"
        },
        "answerFigure": {
          "asset": "safety-stock-a1",
          "alt": "最後の数％で在庫が約2倍！　サービス率100%追いはコスト破綻"
        }
      },
      {
        "perspective": "視点2：安全在庫を減らす最強のレバーは「リードタイム短縮」",
        "cueQuestion": "欠品は増やしたくないけど、倉庫がパンパンだから安全在庫は減らしたいんだよね。もう無理なのかな？",
        "aiAnswer": "サービス率を落とさずに安全在庫を減らす方法が2つあるよ！公式の右辺にある『需要のばらつき（σ）を予測・平準化で抑える』ことと、『調達リードタイム（LT）を短縮する』こと。特にLTを4分の1にできれば、同じサービス率のまま安全在庫を半分に減らせるんだ。",
        "questionConclusion": "そのまま削ると欠品が増えるだけ",
        "points": [
          "安全在庫は「安全係数×需要標準偏差×√調達リードタイム」で決まるため、LT短縮はサービス率を落とさずに在庫を減らせる有効策。",
          "需要予測の精度向上や注文の平準化で需要の標準偏差（σ）を小さくすることも、安全在庫の圧縮に直結する。"
        ],
        "questionFigure": {
          "asset": "safety-stock-q2",
          "alt": "在庫を減らすと欠品しちゃう…"
        },
        "answerFigure": {
          "asset": "safety-stock-a2",
          "alt": "LT短縮なら欠品増やさず半減！　LT短縮と予測精度で在庫を絞る"
        }
      }
    ],
    "quizzes": [
      {
        "question": "需要のばらつきと調達リードタイムが同じ条件のとき、目標サービス率を95%から99.9%へ引き上げると安全在庫はどう変化するか。",
        "choices": [
          "安全係数が大きく跳ね上がるため、必要安全在庫は約2倍近くまで大幅に増加する",
          "サービス率の上昇分と同じ約5%だけ、必要安全在庫がわずかに増加する",
          "欠品が減って回転率が上がるため、必要安全在庫は逆に半分以下へ減少する"
        ],
        "answerIndex": 0,
        "explanation": "正規分布の安全係数kは95%で1.65、99.9%で3.09と約1.87倍になるため、最後の数％の欠品を防ぐには莫大な安全在庫が必要になります。"
      },
      {
        "question": "目標サービス率（欠品防止レベル）を下げずに安全在庫を減らす対策として、最も適切なものはどれか。",
        "choices": [
          "仕入先との連携や工程改善により、調達リードタイムを短縮する",
          "発注の手間を省くため、1回あたりの発注ロットを従来の5倍に増やす",
          "過去の需要データを無視し、勘で安全在庫を一律半分にカットする"
        ],
        "answerIndex": 0,
        "explanation": "安全在庫は「安全係数 × 需要標準偏差 × √リードタイム」で決まるため、調達リードタイムを短縮すればサービス率を維持したまま安全在庫を減らせます（LTが1/4なら安全在庫は1/2）。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-026"
      ],
      "extensions": [
        "reorder-point",
        "term-023",
        "term-024"
      ]
    },
    "workbench": "safety-stock",
    "tableHeadings": [
      "指標・手法",
      "何を決めるか",
      "計算の核となる要素",
      "現場での使い分け"
    ],
    "comparison": [
      [
        "安全在庫",
        "欠品を防ぐクッション量",
        "安全係数×需要標準偏差×√LT",
        "需要や納期のばらつき吸収",
        "/guides/engineer/safety-stock"
      ],
      [
        "サービス率",
        "欠品せず即納できる確率",
        "1 − 許容欠品率（安全係数kへ変換）",
        "重要度に応じた目標設定",
        "/guides/engineer/service-level"
      ],
      [
        "定量発注方式（発注点方式）",
        "いつ発注するか（発注点）",
        "調達期間中の平均需要 ＋ 安全在庫",
        "回転が安定した標準品目",
        "/guides/engineer/reorder-point"
      ],
      [
        "在庫最適化",
        "欠品コストと保管費の均衡",
        "サービス率・LT・安全在庫の総合設計",
        "サプライチェーン全体設計",
        "/guides/engineer/inventory-optimization"
      ]
    ]
  }
};
