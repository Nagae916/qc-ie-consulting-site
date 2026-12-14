export default {
  "id": "must-be-quality",
  "title": "当たり前品質",
  "href": "/guides/engineer/must-be-quality",
  "category": "quality",
  "domainId": "customer-service",
  "secondaryDomains": ["design-qa"],
  "summary": "できていても褒められないが、1つでも欠けた瞬間に信頼を失う「減点方式の絶対ライン」。",
  "registeredOn": "2026-12-03",
  "number": 318,
  "unified_group": "顧客価値・要求品質・UX企画",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "service"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Must-Be Quality"
    ]
  },
  "related": [
    {
      "id": "kano-model",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "attractive-quality",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "conformance-quality",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "当たり前品質",
    "english": "Must-Be Quality",
    "formalDefinition": "品質二元論（狩野モデル）における品質分類の一つで、充足されていれば「当然」と受け止められて積極的な満足にはつながらない一方、わずかでも不充足があると顧客に強い不満やクレームを引き起こす基本的な品質要素。",
    "definitionSource": "狩野紀昭ほか（1984）「魅力的品質と当たり前品質」『品質』Vol.14 No.2",
    "plainSummary": "できていても褒められないが、1つでも欠けた瞬間に信頼を失う「減点方式の絶対ライン」。",
    "certifications": [
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "must-be-quality-concept",
      "lead": "当たり前品質の非対称カーブ"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "品質二元論",
            "href": "/guides/engineer/kano-model"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "魅力的品質",
            "href": "/guides/engineer/attractive-quality"
          },
          {
            "label": "一元的品質（準備中）"
          },
          {
            "label": "クレーム対応（ISO 10002）（準備中）"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "適合品質",
            "href": "/guides/engineer/conformance-quality"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：アンケートで「要望が出ない項目」は省略してもいいのか？",
        "cueQuestion": "顧客アンケートで誰も「電源がちゃんと入ること」なんて書いてこないキュ！要望がないなら優先度を下げても大丈夫キュ？",
        "questionConclusion": "声に出ないからこそ見落とすと致命傷になる",
        "aiAnswer": "そこが一番の落とし穴ピヨ！お客様は「できていて当然」と思っていることほど、わざわざアンケートに書かないピヨね。\nだから声に出た要望だけを追って当たり前品質をおろそかにすると、発売直後に大炎上やリコールにつながってしまうピヨ。\nアンケートに現れない「暗黙の前提」こそ、過去トラブルやFMEAで先回りして洗い出す必要があるピヨよ。",
        "points": [
          "潜在的な必須条件：顧客が言語化しない暗黙の前提ほど、欠けたときの不満ダメージが大きい。",
          "抜け漏れ防止の仕組み：過去のクレーム履歴や設計レビュー・FMEAを使い、当たり前の基準を確実にチェックする。"
        ],
        "questionFigure": {
          "asset": "must-be-quality-q1",
          "alt": "要望0件なら後回し？"
        },
        "answerFigure": {
          "asset": "must-be-quality-a1",
          "alt": "言われなくても必須！　当たり前品質は声に出ない水面下の必須条件"
        }
      },
      {
        "perspective": "視点2：当たり前品質にコストをかけすぎるとどうなるか？",
        "cueQuestion": "絶対にクレームを出したくないから、当たり前品質の項目を他社の10倍の精度まで極限まで作り込むキュ！",
        "questionConclusion": "過剰品質になっても満足度は上がらない",
        "aiAnswer": "基準を満たしたあと、どれだけお金をかけて過剰に作り込んでも、当たり前品質は「普通」のまま満足度が伸びないピヨ。\nしかもコストが上がって価格が高くなれば、かえってお客様に選ばれなくなってしまうピヨね。\n当たり前品質は「基準を100%確実に守りつつ、ムダな過剰スペックは避ける」というメリハリが経営工学の鉄則ピヨよ。",
        "points": [
          "過剰品質の回避：当たり前品質は基準を超えた投資が満足度や売上に結びつきにくい。",
          "資源配分の最適化：当たり前品質を安定・低コストで担保し、浮いた開発資源を差別化領域へ投じる。"
        ],
        "questionFigure": {
          "asset": "must-be-quality-q2",
          "alt": "完璧すぎるほど喜ばれる？"
        },
        "answerFigure": {
          "asset": "must-be-quality-a2",
          "alt": "基準超えはコスパ悪化！　基準を確実に守り、余力は魅力的品質へ回す"
        }
      }
    ],
    "quizzes": [
      {
        "question": "当たり前品質の特徴として最も適切なものはどれか？",
        "choices": [
          "充足すると満足度が大きく上がるが、不充足でも不満にはならない",
          "充足しても当然と受け止められるが、不充足だと強い不満を生む",
          "充足度にかかわらず、顧客の満足度にはほとんど影響しない"
        ],
        "answerIndex": 1,
        "explanation": "当たり前品質は「できていて当然・欠けると即不満」という非対称な性質を持ちます。Aは魅力的品質、Cは無関心品質の説明です。"
      },
      {
        "question": "製品開発において当たり前品質を扱う際の適切な姿勢はどれか？",
        "choices": [
          "アンケートに書かれた項目だけを抽出し、記載のない基本機能は省く",
          "競合と差別化するため、基準を大きく超える過剰なコストを投じる",
          "声に出ない前提を漏れなく基準化し、過不足なく確実に満たす"
        ],
        "answerIndex": 2,
        "explanation": "当たり前品質は顧客が言語化しにくいため、設計側で漏れなく洗い出して基準を確実に満たすことが重要であり、基準以上の過剰投資は避けるべきです。"
      }
    ],
    "related": {
      "prerequisites": [
        "kano-model"
      ],
      "extensions": [
        "attractive-quality",
        "conformance-quality"
      ]
    }
  }
};
