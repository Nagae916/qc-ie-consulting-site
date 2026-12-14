export default {
  "id": "xyz-analysis",
  "title": "XYZ分析",
  "href": "/guides/engineer/xyz-analysis",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": ["production", "data"],
  "registeredOn": "2026-12-07",
  "number": 211,
  "summary": "ABC分析が「売上や金額の大きさ」を見るのに対し、XYZ分析は「売れ方の安定度（予測しやすさ）」を見ます。",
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
      "XYZ Analysis"
    ]
  },
  "related": [
    {
      "id": "term-027",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "safety-stock",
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
    "term": "XYZ分析",
    "english": "XYZ Analysis",
    "formalDefinition": "各品目の需要のばらつき（変動係数：標準偏差÷平均値）の大きさによって、需要が安定したX群、季節性や中程度の変動があるY群、不規則で予測が難しいZ群の3ランクに分類する在庫・需要分析手法。ABC分析と掛け合わせた「ABC×XYZマトリックス（9象限）」で管理方式を設計する。",
    "definitionSource": "ビジネス・キャリア検定（ロジスティクス管理）・サプライチェーンマネジメント（SCM）におけるABC-XYZ分類手法に基づく。",
    "plainSummary": "ABC分析が「売上や金額の大きさ」を見るのに対し、XYZ分析は「売れ方の安定度（予測しやすさ）」を見ます。売上トップのA品目でも、毎日安定して売れる（AX）か、気まぐれにドカンと売れる（AZ）かで、在庫の持ち方はまったく変わります。",
    "certifications": [
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "xyz-analysis-concept",
      "lead": "XYZ分析"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "ABC分析",
            "href": "/guides/engineer/abc-analysis"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "変動係数（CV）（将来接続予定）"
          },
          {
            "label": "安全在庫",
            "href": "/guides/engineer/safety-stock"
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
        "perspective": "視点1：「A品目だから全部しっかり在庫を持とう」の落とし穴",
        "cueQuestion": "ABC分析で売上上位のA品目を洗い出したよ！A品目は欠品させたらダメだから、全部たっぷり安全在庫を持って自動発注にしよう！",
        "aiAnswer": "ちょっと待って！売上高が大きいA品目の中にも、毎日決まった数が出る『AX品』と、半年に1回ドカンと出る『AZ品』が混ざっているんだ。AZ品に安全在庫を積むと、普段は巨大な不良在庫を抱えて大損する。XYZ分析を掛け合わせて、AZ品は受注生産や顧客との事前情報共有に切り替えるのが定石だよ。",
        "questionConclusion": "A品目でも売れ方はバラバラ",
        "points": [
          "ABC分析（金額の重要度）だけでは需要のブレが見えないため、XYZ分析（需要の安定度）と掛け合わせる。",
          "同じA品目でも、AXは自動発注・スリム在庫、AZは過剰在庫を避ける受注手配・顧客連携と管理方針を変える。"
        ],
        "questionFigure": {
          "asset": "xyz-analysis-q1",
          "alt": "A品目は全部手厚く在庫しよう！"
        },
        "answerFigure": {
          "asset": "xyz-analysis-a1",
          "alt": "AXは自動発注、AZは受注対応！　ABC×XYZの9象限で戦略を分ける"
        }
      },
      {
        "perspective": "視点2：「標準偏差が大きい＝不安定」と単純比較してはいけない",
        "cueQuestion": "商品甲は標準偏差が50個、商品乙は標準偏差が10個だから、商品甲のほうがずっと不安定（Z群）だよね？",
        "aiAnswer": "平均の規模を見ないと騙されるよ！もし商品甲の平均が1,000個ならブレはたった5%（変動係数0.05＝超安定のX群）、商品乙の平均が10個ならブレは100%（変動係数1.00＝超不安定のZ群）なんだ。だからXYZ分析では、標準偏差を平均で割った『変動係数』で土俵を揃えて比べるんだよ。",
        "questionConclusion": "規模が違うと標準偏差は比べられない",
        "points": [
          "XYZ分析では、売上の桁が違う品目同士を公平に比べるため、標準偏差ではなく「変動係数（標準偏差÷平均）」を使う。",
          "変動係数が小さいほど需要予測が当たりやすく（X群）、大きいほど見込み在庫のリスクが高い（Z群）。"
        ],
        "questionFigure": {
          "asset": "xyz-analysis-q2",
          "alt": "50個のほうが5倍不安定だ！"
        },
        "answerFigure": {
          "asset": "xyz-analysis-a2",
          "alt": "平均で割った変動係数で比較！　規模差を消す変動係数で判定する"
        }
      }
    ],
    "quizzes": [
      {
        "question": "XYZ分析において、需要の安定度（ばらつきの大きさ）を分類するために用いる統計指標として正しいものはどれか。",
        "choices": [
          "変動係数",
          "在庫回転率",
          "累積構成比"
        ],
        "answerIndex": 0,
        "explanation": "XYZ分析では、平均規模が異なる品目同士の需要のブレを公平に比較するため、変動係数（標準偏差 ÷ 平均値）を用いてX・Y・Zの3群に分類します。"
      },
      {
        "question": "ABC分析とXYZ分析を組み合わせた9象限において、「CZ品目（売上金額は小さく、需要も極めて不規則な品目）」に対する管理方針として、最も適切なものはどれか。",
        "choices": [
          "欠品をゼロにするため、高水準の安全在庫を常時倉庫に積み上げる",
          "原則として常備在庫を持たず、注文が入った都度手配する受注対応や廃番を検討する",
          "専任の需要予測チームを配置し、毎日手作業で発注量を細かく調整する"
        ],
        "answerIndex": 1,
        "explanation": "CZ品目は売上貢献が小さい割に需要予測が困難なため、見込み在庫を持つと滞留・廃棄リスクが高くなります。無在庫・都度手配や品目整理が合理的です。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-027"
      ],
      "extensions": [
        "safety-stock",
        "term-024"
      ]
    },
    "workbench": "xyz-analysis",
    "tableHeadings": [
      "手法・指標",
      "評価する切り口",
      "使うデータ",
      "組み合わせの効果"
    ],
    "comparison": [
      [
        "XYZ分析",
        "需要の安定度・予測しやすさ",
        "需要の変動係数（標準偏差÷平均）",
        "在庫を持つべきか・受注対応かを判断",
        "/guides/engineer/xyz-analysis"
      ],
      [
        "ABC分析",
        "金額・売上の重要度",
        "年間出荷金額・使用金額の累積比",
        "管理に手間をかける優先順位を決定",
        "/guides/engineer/abc-analysis"
      ],
      [
        "安全在庫",
        "欠品を防ぐクッション量",
        "安全係数×需要標準偏差×√LT",
        "X群は小さく、Y/Z群は肥大化に注意",
        "/guides/engineer/safety-stock"
      ],
      [
        "在庫最適化",
        "欠品と過剰在庫の最適バランス",
        "ABC×XYZの9象限別ルール",
        "全品一律管理からの脱却",
        "/guides/engineer/inventory-optimization"
      ]
    ]
  }
};
