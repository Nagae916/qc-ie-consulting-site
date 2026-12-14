export default {
  "id": "make-to-stock",
  "title": "見込生産（MTS）",
  "href": "/guides/engineer/make-to-stock",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": ["logistics"],
  "summary": "注文を待たずに需要を見込んで先に完成品を作っておく「即納・量産型」の生産スタイル。",
  "registeredOn": "2026-12-03",
  "number": 153,
  "unified_group": "生産方式・トヨタ生産方式（TPS）",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning"
    ],
    "processTags": [
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Make to Stock"
    ]
  },
  "related": [
    {
      "id": "term-006",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "make-to-order",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "assemble-to-order",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-022",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "見込生産（MTS）",
    "english": "Make to Stock",
    "formalDefinition": "顧客からの具体的な注文が入る前に需要を予測し、あらかじめ製品を完成品在庫として生産・保管しておき、注文を受けたら即座に在庫から出荷する生産方式。",
    "definitionSource": "JIS Z 8141（生産管理用語）／中小企業診断士・ビジネスキャリア検定標準テキスト",
    "plainSummary": "注文を待たずに需要を見込んで先に完成品を作っておく「即納・量産型」の生産スタイル。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "sme-consultant" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "make-to-stock-concept",
      "lead": "4つの生産方式（MTS／ATO／MTO／ETO）とデカップリングポイント比較"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "生産計画",
            "href": "/guides/engineer/production-planning"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "受注生産（MTO）",
            "href": "/guides/engineer/make-to-order"
          },
          {
            "label": "受注組立生産（ATO）",
            "href": "/guides/engineer/assemble-to-order"
          },
          {
            "label": "デカップリングポイント",
            "href": "/guides/engineer/decoupling-point"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "在庫最適化",
            "href": "/guides/engineer/inventory-optimization"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：見込生産なら「いつでも即納・欠品ゼロ」の無敵の方式か？",
        "cueQuestion": "見込生産なら倉庫に完成品が並んでいるから、注文が来たらすぐ届けられて欠品も起きない最強の方式キュ！",
        "questionConclusion": "予測が外れると売れ残り在庫と欠品の両リスクを抱える",
        "aiAnswer": "即納できるのは大きな強みだけど、見込生産は「需要予測」が外れた瞬間に大きなリスクを背負うピヨ！\n強気に作りすぎれば売れ残り在庫が山積みになって保管費や廃棄ロスが膨らみ、弱気に作れば結局欠品して販売チャンスを逃すピヨね。\nだから見込生産では、需要予測の精度アップと、適正在庫を保つ在庫管理（安全在庫・発注方式）が命綱になるピヨよ。",
        "points": [
          "予測リスクの管理：完成品在庫を持つため、需要予測の誤差がそのまま過剰在庫や欠品に直結する。",
          "向いている製品特性：規格が標準化されていて需要が比較的安定し、短い納期が求められる日用品・量産品に適する。"
        ],
        "questionFigure": {
          "asset": "make-to-stock-q1",
          "alt": "在庫があれば最強？"
        },
        "answerFigure": {
          "asset": "make-to-stock-a1",
          "alt": "予測外れが利益を直撃！　即納のメリットと「売れ残り在庫リスク」は表裏一体"
        }
      },
      {
        "perspective": "視点2：多品種・特注品まで見込生産で回そうとするとどうなるか？",
        "cueQuestion": "お客様の好みに合わせて色や仕様を50種類に増やしたけど、今までどおり全部「見込生産」で即納を狙うキュ！",
        "questionConclusion": "品種が増えるほど完成品在庫は爆発的に膨らむ",
        "aiAnswer": "品種（SKU）が増えるほど1品種あたりの需要予測は当たりにくくなり、全部を完成品で持つと倉庫も運転資金もパンクしてしまうピヨ！\nそんなときは、共通部品だけ見込みで作って注文後に組み立てる「受注組立生産（ATO）」や、注文後に作る「受注生産（MTO）」へ切り替えるのが経営工学の定石ピヨね。\n製品の特性に合わせて「どこに在庫を持つか（デカップリングポイント）」を設計するピヨよ。",
        "points": [
          "方式の使い分け：標準・大量品はMTS、仕様選択が多い製品はATOやMTOへとデカップリングポイントを見直す。",
          "在庫と納期のトレードオフ：即納を優先するほど在庫負担が増えるため、市場が求める許容納期から逆算して決める。"
        ],
        "questionFigure": {
          "asset": "make-to-stock-q2",
          "alt": "50種類全部在庫すればOK？"
        },
        "answerFigure": {
          "asset": "make-to-stock-a2",
          "alt": "品種が多いならATO・MTOへ！　多品種化するほどデカップリングポイントを上流へ移す"
        }
      }
    ],
    "quizzes": [
      {
        "question": "見込生産（MTS）の最大のメリットと引き換えに抱える代表的なリスクはどれか？",
        "choices": [
          "需要予測が外れた際の売れ残り在庫（過剰在庫）や陳腐化のリスク",
          "注文を受けてから設計を始めるため納期が極端に長くなるリスク",
          "完成品在庫を一切持たないため1個も即納できないリスク"
        ],
        "answerIndex": 0,
        "explanation": "見込生産は完成品在庫から即納できる反面、需要予測より売れなかった場合に完成品がそのまま滞留・廃棄になるリスクを抱えます。"
      },
      {
        "question": "4つの生産方式（MTS・ATO・MTO・ETO）のうち、注文が入るポイント（デカップリングポイント）が最も下流（出荷直前）にあるものはどれか？",
        "choices": [
          "受注生産（MTO）",
          "受注組立生産（ATO）",
          "見込生産（MTS）"
        ],
        "answerIndex": 2,
        "explanation": "MTSは完成品まで見込みで作り終えた出荷直前に注文が入るため、デカップリングポイントが最も下流になります。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-006"
      ],
      "extensions": [
        "make-to-order",
        "assemble-to-order",
        "term-022",
        "term-024"
      ]
    }
  }
};
