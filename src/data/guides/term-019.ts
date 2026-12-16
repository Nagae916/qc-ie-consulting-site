export default {
  "id": "term-019",
  "title": "MRP",
  "category": "production",
  "summary": "MRPを、MPS・BOM・在庫情報・リードタイムを用いて資材所要量を計画する仕組みとして整理します。",
  "domainId": "production",
  "secondaryDomains": ["logistics"],
  "registeredOn": null,
  "href": "/guides/engineer/mrp",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning",
      "logistics"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "資材所要量計画",
      "Material Requirements Planning",
      "MRP"
    ]
  },
  "related": [
    {
      "id": "term-006",
      "role": "companion",
      "reason": "製品を作る計画から、部品をいつどれだけ手配するかへ進めます。"
    },
    {
      "id": "term-018",
      "role": "companion",
      "reason": "製品の親子構成を使って、必要な部品と数量へ計画を展開できます。"
    },
    {
      "id": "term-057",
      "role": "companion",
      "reason": "部品の手配計算に使う在庫・受発注・品目データがどこから来るか整理できます。"
    }
  ],
  "quiz": {
    "question": "品目の必要数と必要時期を展開するMRPで、製品計画と一緒に使うのは？",
    "choices": [
      "担当者の出勤表だけ",
      "部品表と在庫・調達期間",
      "製品の外観写真だけ"
    ],
    "answerIndex": 1,
    "explanation": "BOMで部品需要に展開し、在庫と納期を使って手配量と時期を考えます。"
  },
  "platform": {
    "format": "compact",
    "term": "MRP（資材所要量計画）",
    "english": "Material Requirements Planning",
    "plainSummary": "MRPを、MPS・BOM・在庫情報・リードタイムを用いて資材所要量を計画する仕組みとして整理します。",
    "formalDefinition": "基準生産計画（MPS）・部品表（BOM）・在庫記録の3つのデータをもとに、「どの部品を」「いつ」「いくつ」発注・製造すべきかを納期から逆算して自動計算する生産・資材管理手法（Material Requirements Planning）。",
    "definitionComparisons": [
      [
        "基本ロジック",
        "製品需要からBOMを展開して総所要量を出し、有効在庫を差し引いた正味所要量を、各部品の調達・製造リードタイム分だけ前倒しして手配日を決定する。"
      ]
    ],
    "certifications": [],
    "diagram": {
      "kind": "illustration",
      "asset": "mrp",
      "lead": "MRP展開",
      "alt": "基準生産計画（MPS）・部品表（BOM）・在庫データ → MRP展開（在庫差引＋リードタイム逆算） → 購買発注指示・製造着手指示"
    },
    "dialogue": [
      {
        "perspective": "視点1：現場・購買手配の目線",
        "cueQuestion": "部品が足りなくなったらその都度発注する「発注点方式」と、MRPって何が違うのかキュ？\n在庫が減ったら買う方がシンプルで分かりやすい気がするキュ。",
        "aiAnswer": "製品1台に何百個もの部品を使う工場では、発注点だけだと欠品と余剰在庫が同時に起きるピヨ！\nMRPは「いつ完成品を何台作るか」からBOMを使って全部品の必要数と手配日を逆算するから、必要なときに必要な分だけピタッと揃えられるピヨ。",
        "points": [
          "独立需要品（完成品や汎用消耗品）には発注点方式、完成品の生産計画に連動する従属需要品（組立部品・専用部材）にはMRPを使うのが使い分けの基本です。"
        ]
      },
      {
        "perspective": "視点2：システム・データ精度の目線",
        "cueQuestion": "じゃあ、MRPシステムを入れれば自動で欠品ゼロになって工場がラクになるキュ？\n計算は全部パソコンがやってくれるから安心キュ。",
        "aiAnswer": "元になるBOMと在庫データが1ヶ所でも狂っていると、システムが堂々と間違った発注を出すピヨ！\n帳簿在庫と実在庫のズレや、設計変更の未反映があると、MRPは一気に信頼を失うピヨ。現場の棚卸精度とBOMメンテが命なんだピヨ。",
        "points": [
          "MRPは「無限能力（設備や人手の上限を考慮しない）」で計算するのが基本です。能力制約を踏まえた負荷調整（CRP・スケジューリング）とセットで回しましょう。"
        ]
      }
    ],
    "practice": [
      "多部品・組立製造の購買自動化：数千点に及ぶ部品の==納期逆算と発注計画==をシステム化し、手配漏れによるライン停止を防ぐ。",
      "仕掛在庫・保管スペースの圧縮：完成納期から逆算したジャストなタイミングで部材を受け入れ、==過剰在庫とキャッシュ流出==を抑える。",
      "計画変更時の即時再計算：受注増減や納期変更が入った際、影響を受ける部品の過不足を即座に洗い出して==緊急手配・キャンセル判断==を行う。"
    ],
    "quizzes": [
      {
        "question": "MRPの計算を正しく機能させるために不可欠な三つの基礎データの組合せはどれですか。",
        "choices": [
          "基準生産計画、部品表、在庫記録",
          "財務諸表、従業員名簿、広告予算",
          "出荷検査成績書、クレーム履歴、設備台帳"
        ],
        "answerIndex": 0,
        "explanation": "MRPは基準生産計画（何台いつ作るか）、部品表（どの部品が何個要るか）、在庫記録（今いくつ手元にあるか）の三つを掛け合わせて正味所要量と手配日を算出します。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "BOM",
            "termId": "term-018"
          },
          {
            "label": "生産計画",
            "termId": "term-006"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "MRP",
            "termId": "term-019"
          },
          {
            "label": "EOQ",
            "termId": "term-206"
          },
          {
            "label": "在庫最適化",
            "termId": "term-024"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "スケジューリング・APS",
            "termId": "term-100"
          },
          {
            "label": "TOC理論",
            "termId": "term-094"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "ERP",
            "termId": "term-057"
          },
          {
            "label": "SCM",
            "termId": "term-020"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-018",
        "term-006"
      ],
      "extensions": [
        "term-100",
        "term-094",
        "term-057",
        "term-020"
      ]
    }
  }
};
