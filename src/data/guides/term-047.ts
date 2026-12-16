export default {
  "id": "term-047",
  "title": "OEE",
  "category": "production",
  "summary": "OEEを、設備停止、性能低下、品質損失を可視化し、生産性改善に活用する指標として整理します。",
  "domainId": "production",
  "secondaryDomains": ["data"],
  "registeredOn": null,
  "href": "/guides/engineer/oee",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [
      "data"
    ],
    "themeTags": [
      "planning",
      "economics"
    ],
    "processTags": [
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "設備総合効率",
      "OEE"
    ]
  },
  "related": [
    {
      "id": "term-013",
      "role": "companion",
      "reason": "設備が使えるかに加え、速度低下や不良も含めて生産の損失を見ます。"
    },
    {
      "id": "term-012",
      "role": "companion",
      "reason": "交換式部品の寿命が短いと、部品交換による設備の停止が増えないか確認できます。"
    },
    {
      "id": "term-010",
      "role": "companion",
      "reason": "復旧を早めた効果が、設備効率の停止損失と、それ以外の損失のどちらに現れたか分かります。"
    },
    {
      "id": "term-023",
      "role": "companion",
      "reason": "設備で失った稼働・速度・良品のどこが、注文から出荷までの遅れにつながるか考えられます。"
    }
  ],
  "quiz": {
    "question": "故障がない日でもOEEが低いとき、何を確認しますか。",
    "choices": [
      "故障件数だけ",
      "製品の販売価格だけ",
      "運転速度の低下や不良による損失"
    ],
    "answerIndex": 2,
    "explanation": "OEEは稼働、性能、良品の三つの面から設備の損失を見ます。"
  },
  "platform": {
    "format": "compact",
    "term": "OEE（設備総合効率）",
    "english": "Overall Equipment Effectiveness",
    "plainSummary": "OEEを、設備停止、性能低下、品質損失を可視化し、生産性改善に活用する指標として整理します。",
    "formalDefinition": "製造設備が本来生み出せるはずの生産能力に対して、実際にどれだけ「良品」を生み出せたかを総合的に測る指標（Overall Equipment Effectiveness）。",
    "definitionComparisons": [
      [
        "公式",
        "OEE ＝ 時間稼働率 × 性能稼働率 × 良品率"
      ],
      [
        "6大ロスとの対応",
        "時間稼働率（故障停止・段取調整ロス）、性能稼働率（チョコ停・速度低下ロス）、良品率（不良手直し・立ち上げロス）。世界標準の優良水準は85%以上とされる。"
      ]
    ],
    "certifications": [],
    "workbench": "oee",
    "diagram": {
      "kind": "motion",
      "lead": "3つの稼働率がどれも80〜90%台でも、掛け算するとOEEは大きく下がる。逆に一番低いロスを集中改善すれば、設備を増やさず生産能力を大きく伸ばせる。"
    },
    "dialogue": [
      {
        "perspective": "視点1：現場・保全の目線",
        "cueQuestion": "うちの工場、設備は1日中ほとんど止まらず動いてるから稼働率90%超えで絶好調キュ！\nわざわざOEEなんて3つも掛け算して測る必要あるのかキュ？",
        "aiAnswer": "動いている時間だけ見てると、「スピード低下」や「チョコ停」「不良」の隠れロスを見逃すピヨ！\nOEEは時間・性能・良品の3つを掛け合わせるから、「止まってないけど実は本来の速度の8割しか出てない」みたいな現場の本当のボトルネックが一発で見えるピヨ。",
        "points": [
          "「稼働率が高いのに納期が厳しい・残業が減らない」現場は、時間稼働率だけを見て性能ロス（速度低下・チョコ停）を見落としているケースが大半です。"
        ]
      },
      {
        "perspective": "視点2：経営・生産管理の目線",
        "cueQuestion": "たしかに、85%と80%と95%を掛けたら64%台まで落ちるのは衝撃キュ……。\nでも、どうやってOEEを上げていけばいいキュ？",
        "aiAnswer": "3要素の中で「一番数字が低いロス」から叩くのが最速ピヨ！\n段取時間が長いならSMED、故障が多いならMTBF・MTTR改善、不良が多いなら管理図やポカヨケというふうに打ち手が直結するピヨ。新設備を買う前にOEEを15ポイント上げれば、投資ほぼゼロで工場の能力が増えるピヨ。",
        "points": [
          "OEEは単なる成績表ではなく、設備投資を抑えて既存ラインの潜在能力を引き出すための「改善優先度マップ」として使う指標です。"
        ]
      }
    ],
    "practice": [
      "ボトルネック設備の能力底上げ：受注増や人手不足への対応時、新設投資の前に既存ネック設備のOEEを分解し、==最大のロス（段取・チョコ停・不良）==を集中改善する。",
      "TPM・保全活動の成果測定：予防保全やSMED、MTBF・MTTR改善の成果を、==現場共通の単一指標（OEE推移）==で月次管理する。",
      "ライン間・工場間のベンチマーク：機種やラインが異なる設備同士でも、同一基準のOEEで比較して==優良ラインの標準==を横展開する。"
    ],
    "quizzes": [
      {
        "question": "製造ラインで設備総合効率（OEE）を算出・活用する最大のメリットとして、最も適切なものはどれですか。",
        "choices": [
          "停止・速度低下・不良という三つのロスを掛け合わせて捉え、設備の本当の稼働実力と改善の急所を特定できる",
          "設備が動いていた時間だけを測定すればよいため、不良品の数や加工スピードを計測する手間を省ける",
          "新しい大型設備を導入する際の購入金額と減価償却年数だけを正確に比較できる"
        ],
        "answerIndex": 0,
        "explanation": "OEEは時間稼働率・性能稼働率・良品率の積で設備の総合的な実力を捉えるため、停止だけでなく速度低下や不良を含めた真の改善ポイントを特定できます。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "MTBF",
            "termId": "term-011"
          },
          {
            "label": "MTTR",
            "termId": "term-010"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "OEE（設備総合効率）",
            "termId": "term-047"
          },
          {
            "label": "SMED",
            "termId": "term-016"
          },
          {
            "label": "段取短縮",
            "termId": "term-051"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "生産計画",
            "termId": "term-006"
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
            "label": "JIT",
            "termId": "term-048"
          },
          {
            "label": "KPIマネジメント",
            "termId": "term-064"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-011",
        "term-010"
      ],
      "extensions": [
        "term-006",
        "term-094",
        "term-048",
        "term-064"
      ]
    }
  }
};
