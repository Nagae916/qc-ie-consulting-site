export default {
  "id": "target-quality",
  "title": "ねらいの品質",
  "href": "/guides/engineer/target-quality",
  "category": "quality",
  "domainId": "design-qa",
  "summary": "ものづくりを始める前に「どこを狙って作るか」を決める設計のマト（目標設定）。",
  "registeredOn": "2026-12-03",
  "number": 104,
  "unified_group": "品質概念・企画設計（QFD/VE/DR）",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "design"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Quality of Design (Target)"
    ]
  },
  "related": [
    {
      "id": "term-002",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "term-003",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "realized-quality",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "conformance-quality",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "ねらいの品質",
    "english": "Quality of Design (Target)",
    "formalDefinition": "顧客の要求や市場ニーズ、コスト・法規制などを踏まえ、企画・設計段階で「どのような機能・性能・仕様の製品を目指すか」を定めた目標品質。「設計品質」と同義で使われる。",
    "definitionSource": "JIS Z 8101-2／日本品質管理学会（JSQC）",
    "plainSummary": "ものづくりを始める前に「どこを狙って作るか」を決める設計のマト（目標設定）。",
    "certifications": [
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "target-quality-concept",
      "lead": "ねらいの品質（的の設定）とできばえの品質（命中精度）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "要求品質",
            "href": "/guides/engineer/qfd#required-quality"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "設計品質",
            "href": "/guides/engineer/qfd#design-quality"
          },
          {
            "label": "できばえの品質",
            "href": "/guides/engineer/realized-quality"
          },
          {
            "label": "適合品質",
            "href": "/guides/engineer/conformance-quality"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "品質機能展開（QFD）",
            "href": "/guides/engineer/qfd"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「ねらいの品質」はスペックが高いほど良いのか？",
        "cueQuestion": "ねらいの品質って、どうせなら最高級パーツを使って世界一のハイスペックを狙うのが一番いいに決まってるキュ！",
        "questionConclusion": "最高スペックが最適の「ねらい」とは限らない",
        "aiAnswer": "性能が高ければ高いほど良いとは限らないピヨ！\nたとえば「毎日気軽に使える500円のボールペン」が欲しいお客様に、チタン製で1万円の超耐久ペンを設計しても高すぎて買ってもらえないピヨね。\nねらいの品質は「ターゲット顧客の用途と支払える価格（コスト）のバランスが最も良い点」を狙うのが正解ピヨよ。",
        "points": [
          "高スペック≠高品質：ねらいの品質は「最高性能」ではなく「ターゲット顧客の用途・価格に最適な水準」で決める。",
          "過剰品質の防止：顧客が価値を感じない過剰な仕様は、原価高騰と競争力低下を招く。"
        ],
        "questionFigure": {
          "asset": "target-quality-q1",
          "alt": "スペックMAXが正義？"
        },
        "answerFigure": {
          "asset": "target-quality-a1",
          "alt": "用途と価格のバランスが命！　顧客の用途と価格に見合う適正水準を狙う"
        }
      },
      {
        "perspective": "視点2：「ねらいの品質」が甘くても、製造現場の頑張りで挽回できるか？",
        "cueQuestion": "企画や設計の「ねらい」がちょっと曖昧でも、優秀な製造現場が気合いで丁寧に作れば、いい製品になるキュ？",
        "questionConclusion": "上流のねらいのミスは下流の現場では挽回できない",
        "aiAnswer": "どれだけ腕のいい職人が丁寧に作っても、最初の設計図（ねらい）が使いにくかったり故障しやすい構造だったりしたら、現場の努力だけでは直せないピヨ。\nしかも設計段階での手直しは安く済むのに、量産後に設計ミスが発覚すると金型改修やリコールで何十倍ものコストがかかるピヨね。\nだからこそ企画・設計の上流で「ねらいの品質」を固め切ることが一番コスパの良い品質管理ピヨよ。",
        "points": [
          "源流管理の重要性：製品の品質とコストの大半は企画・設計段階（ねらいの品質）で決まる。",
          "製造との事前連携：デザインレビュー等を通じて、作りやすさ・検査しやすさも「ねらい」に織り込む。"
        ],
        "questionFigure": {
          "asset": "target-quality-q2",
          "alt": "現場の腕でカバーできる？"
        },
        "answerFigure": {
          "asset": "target-quality-a2",
          "alt": "上流で直すのが圧倒的に安い！　ねらいの品質は上流の設計段階で作り込む"
        }
      }
    ],
    "quizzes": [
      {
        "question": "「ねらいの品質」を決める際に最も重視すべき観点はどれか？",
        "choices": [
          "コストを度外視して技術的に可能な最高スペックを設定すること",
          "ターゲット顧客の用途・期待と価格・コストの最適なバランスを見極めること",
          "製造現場で現在余っている材料だけで作れる仕様に限定すること"
        ],
        "answerIndex": 1,
        "explanation": "ねらいの品質（設計品質）は、顧客の要求品質・利用シーン・適正価格のバランスをとって最適な目標仕様を定めることが本質です。"
      },
      {
        "question": "企画・設計段階の「ねらいの品質」に不備があった場合、製造段階での対応として正しい認識はどれか？",
        "choices": [
          "製造現場の熟練作業で適合品質を100%にすれば設計不備も解消できる",
          "出荷前の全数検査を強化すれば設計不備による不満をなくせる",
          "製造や検査だけでは根本解決できず、上流の設計見直しが必要になる"
        ],
        "answerIndex": 2,
        "explanation": "設計段階での機能不足や使いにくさなどの不備は、下流の製造・検査でいくら丁寧に作っても解決できないため、上流で作り込む必要があります。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-002"
      ],
      "extensions": [
        "term-003",
        "realized-quality",
        "conformance-quality",
        "term-004"
      ]
    }
  }
};
