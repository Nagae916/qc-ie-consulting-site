export default {
  "id": "assemble-to-order",
  "title": "受注組立生産（ATO）",
  "href": "/guides/engineer/assemble-to-order",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": ["logistics"],
  "summary": "共通パーツだけ先に用意しておき、注文に合わせて最後だけ組み立てる「短納期×カスタムのいいとこ取り」。",
  "registeredOn": "2026-12-03",
  "number": 155,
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
      "Assemble to Order"
    ]
  },
  "related": [
    {
      "id": "make-to-stock",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "make-to-order",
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
    "term": "受注組立生産（ATO）",
    "english": "Assemble to Order",
    "formalDefinition": "共通部品や半製品（モジュール）までは見込生産で在庫しておき、顧客から注文を受けて仕様が確定した段階で最終組立・仕上げを行って出荷する、見込生産（MTS）と受注生産（MTO）の中間型の生産方式。",
    "definitionSource": "JIS Z 8141（生産管理用語）／中小企業診断士・ビジネスキャリア検定標準テキスト",
    "plainSummary": "共通パーツだけ先に用意しておき、注文に合わせて最後だけ組み立てる「短納期×カスタムのいいとこ取り」。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "sme-consultant" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "assemble-to-order-concept",
      "lead": "4つの生産方式（MTS／ATO／MTO／ETO）とデカップリングポイント比較"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "見込生産（MTS）",
            "href": "/guides/engineer/make-to-stock"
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
            "label": "デカップリングポイント",
            "href": "/guides/engineer/decoupling-point"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "モジュラー設計（準備中）"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：ATOはなぜ「在庫を抑えつつ短納期・多品種」を実現できるのか？",
        "cueQuestion": "仕様のバリエーションが何十通りもあるのに、ATOだとどうしてMTSより在庫が少なくて、MTOより納期が早いキュ？",
        "questionConclusion": "組み合わせ分岐の直前で在庫を持つから効率が良い",
        "aiAnswer": "秘密は「最終的な組み合わせが枝分かれする手前（共通モジュール）」で在庫をまとめることにあるピヨ！\nたとえばBTOパソコンなら、CPU・メモリ・SSDを部品のまま持っておけば、注文後に組み合わせるだけで何百通りの仕様を数日で届けられるピヨね。\n完成品ごとに在庫を分けるより需要のブレが打ち消し合う（リスクプーリング）から、在庫も少なく済むピヨよ。",
        "points": [
          "デカップリングポイントの妙：製品バリエーションが爆発する直前の工程に在庫を置くことで、在庫削減と短納期を同時に達成する。",
          "遅延差別化（ポストポーンメント）：最終仕様の決定をできる限り下流工程へ遅らせるほど、需要予測の誤差リスクを小さくできる。"
        ],
        "questionFigure": {
          "asset": "assemble-to-order-q1",
          "alt": "なんで両立できるの？"
        },
        "answerFigure": {
          "asset": "assemble-to-order-a1",
          "alt": "9種の部品で27通りを即座に作れる！　分岐直前の共通部品在庫で多品種と短納期を両立する"
        }
      },
      {
        "perspective": "視点2：今の製品設計のまま、工場の運用だけでATOに切り替えられるか？",
        "cueQuestion": "ATOってすごく便利そうだから、明日からうちの工場も部品在庫だけ持って受注組立に切り替えちゃうキュ！",
        "questionConclusion": "部品の共通化・モジュラー設計がないとATOは機能しない",
        "aiAnswer": "もし製品ごとに専用部品ばかり使っていたら、部品のまま在庫しても結局「完成品ごとに別々の在庫を持つ」のと変わらなくなってしまうピヨ！\nATOを成功させるには、設計段階からインターフェースを標準化して組み合わせやすくする「モジュラー設計」や部品共通化が欠かせないピヨね。\n工場の生産方式と設計部門のタッグがあって初めてATOの威力が出るピヨよ。",
        "points": [
          "設計との連動（モジュラー化）：部品の共通化と接続仕様の標準化を進めなければ、部品在庫の種類が膨らみATOの利点が消える。",
          "組立工程のスピード化：受注後の組立・検査時間が顧客の待ち時間になるため、段取替えや作業手順の単純化が鍵となる。"
        ],
        "questionFigure": {
          "asset": "assemble-to-order-q2",
          "alt": "運用だけ変えればすぐできる？"
        },
        "answerFigure": {
          "asset": "assemble-to-order-a2",
          "alt": "設計と工場のタッグが必須！　ATO成功の前提は「部品共通化・モジュラー設計」"
        }
      }
    ],
    "quizzes": [
      {
        "question": "受注組立生産（ATO）の代表的な実例として最も適切なものはどれか？",
        "choices": [
          "注文時にCPUやメモリ容量を選んで数日で組み立て出荷されるBTOパソコン",
          "注文が入ってからゼロから建築設計図を描く特注の橋梁工事",
          "年間を通じて同じ仕様で大量生産し店頭に並べる定番の乾電池"
        ],
        "answerIndex": 0,
        "explanation": "共通パーツを在庫しておき、顧客の選択仕様に合わせて最終組立を行うBTOパソコンや自動車のオプション生産はATOの代表例です。BはETO、CはMTSです。"
      },
      {
        "question": "受注組立生産（ATO）を効果的に運用するために、設計段階で特に重要となる取り組みはどれか？",
        "choices": [
          "すべての製品に固有の専用部品を採用して構造を複雑化する",
          "部品の共通化やモジュラー設計を進め、組み合わせやすくする",
          "完成品在庫をすべてのバリエーション分あらかじめ満タンに保管する"
        ],
        "answerIndex": 1,
        "explanation": "部品共通化・モジュラー設計によって少ない部品在庫から多様な製品を短時間で組み立てられるようにすることが、ATO成功の必須条件です。"
      }
    ],
    "related": {
      "prerequisites": [
        "make-to-stock"
      ],
      "extensions": [
        "make-to-order",
        "term-022"
      ]
    }
  }
};
