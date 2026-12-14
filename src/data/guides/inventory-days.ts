export default {
  "id": "inventory-days",
  "title": "在庫回転期間（在庫日数）",
  "href": "/guides/engineer/inventory-days",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": ["production", "management"],
  "registeredOn": "2026-12-09",
  "number": 212,
  "summary": "「いま倉庫にある在庫は、あと何日分の売上に当たるか？」を日数で直感的に表したモノサシ。",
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
      "Days Inventory Outstanding (DIO)"
    ]
  },
  "related": [
    {
      "id": "term-025",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "cycle-counting",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "在庫回転期間（在庫日数）",
    "english": "Days Inventory Outstanding (DIO)",
    "formalDefinition": "現在保有している在庫が、通常の販売・消費ペースで何日分（または何ヶ月分）に相当するかを示す指標。在庫が仕入れから出荷・販売までに倉庫内にとどまる平均滞留期間を表す。",
    "definitionSource": "ビジネス・キャリア検定（ロジスティクス管理）・中小企業診断士（財務・会計／運営管理）の在庫効率および運転資本指標に基づく。",
    "plainSummary": "「いま倉庫にある在庫は、あと何日分の売上に当たるか？」を日数で直感的に表したモノサシ。在庫回転率のちょうど裏返しで、日数が短いほどキャッシュ（現金）に戻るスピードが速い優秀な在庫運用と言えます。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "sme-consultant" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "inventory-days-concept",
      "lead": "在庫回転期間（在庫日数）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "在庫回転率",
            "termId": "term-025"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "キャッシュ・コンバージョン・サイクル（CCC）",
            "termId": "cash-conversion-cycle"
          },
          {
            "label": "循環棚卸（サイクルカウント）",
            "termId": "cycle-counting"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「在庫金額だけ見て安心」する落とし穴",
        "cueQuestion": "A商品の在庫は1,000万円、B商品の在庫は300万円。金額が大きいA商品の方が在庫を持ちすぎだから、A商品から先に削ればいいよね？",
        "aiAnswer": "売上ペースを見ないと大間違いするよ！もしA商品は毎日100万円売れるなら在庫はたった『10日分』だけど、B商品が毎日3万円しか売れないなら在庫はなんと『100日分（3ヶ月超）』も眠っていることになるんだ。在庫日数（回転期間）に直すことで、本当の過剰在庫が初めて見えるんだよ。",
        "questionConclusion": "金額だけでは過剰か判断できない",
        "points": [
          "在庫の多寡は金額や個数の絶対値ではなく、販売・消費スピードに対する「何日分か（在庫回転期間）」で評価する。",
          "回転率（年何回）よりも「あと何日分あるか」という日数表現の方が、現場の調達リードタイムや資金繰りと直接比較しやすい。"
        ],
        "questionFigure": {
          "asset": "inventory-days-q1",
          "alt": "金額が大きいA商品が危険だ！"
        },
        "answerFigure": {
          "asset": "inventory-days-a1",
          "alt": "日数に直すとB商品が10倍重い！　売上対比の日数で過剰を見抜く"
        }
      },
      {
        "perspective": "視点2：在庫日数が伸びると「黒字でも資金繰りが苦しくなる」",
        "cueQuestion": "倉庫にまだスペースはあるし、在庫日数が30日から60日に伸びても、いつか売れるなら会社のお金は減らないでしょ？",
        "aiAnswer": "仕入代金は先に現金で払っているのに、在庫日数が30日伸びるということは、その分だけ現金の回収が30日遅れることなんだ。在庫回転期間は運転資金を測るキャッシュ・コンバージョン・サイクル（CCC）のど真ん中の要素。日数が膨らむと手元資金が枯渇しやすくなるんだよ。",
        "questionConclusion": "現金が倉庫に縛り付けられる",
        "points": [
          "在庫回転期間の長期化は、現金が在庫として寝ている期間（運転資本の拘束）が伸びることを意味し、資金繰りを圧迫する。",
          "調達リードタイムと比較して適正な在庫日数ターゲットを設定し、過剰在庫と欠品リスクのバランスをとることが重要。"
        ],
        "questionFigure": {
          "asset": "inventory-days-q2",
          "alt": "資産のまま残ってるし平気！"
        },
        "answerFigure": {
          "asset": "inventory-days-a2",
          "alt": "在庫が30日伸びる＝現金化が30日遅れる！　在庫日数短縮はキャッシュ創出そのもの"
        }
      }
    ],
    "quizzes": [
      {
        "question": "在庫金額だけでは在庫の適正水準を判断できず、在庫回転期間（在庫日数）を確認すべき理由として最も適切なものはどれか。",
        "choices": [
          "販売や消費のスピードに対して何日分の在庫を抱えているかを測ることで、本当の過剰在庫や欠品リスクを見抜けるから",
          "在庫回転期間は倉庫の床面積だけで決まり、売上高とは無関係に計算できるから",
          "在庫回転期間が長いほど、商品の鮮度や資金繰りが自動的に改善するから"
        ],
        "answerIndex": 0,
        "explanation": "在庫金額が大きくても売上ペースが速ければ適正であり、逆に金額が小さくても売れ行きが鈍ければ深刻な過剰在庫です。日数換算することで実態を正しく評価できます。"
      },
      {
        "question": "在庫回転期間（在庫日数）が大幅に長期化したときに、企業の経営・財務面で生じやすい影響はどれか。",
        "choices": [
          "現金が在庫として長期間拘束されるため、資金繰り（キャッシュフロー）が悪化しやすくなる",
          "倉庫の保管スペースに余裕が生まれ、管理コストが大幅に下がる",
          "仕入れから現金回収までの期間が短縮され、手元資金が急増する"
        ],
        "answerIndex": 0,
        "explanation": "在庫回転期間はキャッシュ・コンバージョン・サイクル（CCC）の主要構成要素であり、長期化すると運転資金の圧迫や陳腐化・廃棄リスクの増大を招きます。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-025"
      ],
      "extensions": [
        "cycle-counting"
      ]
    }
  }
};
