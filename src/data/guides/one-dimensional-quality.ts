export default {
  "id": "one-dimensional-quality",
  "title": "一元的品質",
  "href": "/guides/engineer/one-dimensional-quality",
  "category": "quality",
  "domainId": "customer-service",
  "secondaryDomains": ["design-qa"],
  "registeredOn": "2026-12-07",
  "number": 320,
  "summary": "「良ければ良いほど嬉しく、悪ければ悪いほどガッカリする」という、いちばん素直な比例関係の品質。",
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
      "One-Dimensional Quality"
    ]
  },
  "related": [
    {
      "id": "kano-model",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "must-be-quality",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "attractive-quality",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-003",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "一元的品質",
    "english": "One-Dimensional Quality",
    "formalDefinition": "品質二元論（狩野モデル）における品質要素の1つで、物理的な充足度が高いほど顧客満足が直線的に高まり、逆に不足すればするほど不満が大きくなる品質特性（例：自動車の燃費、スマホのバッテリー持続時間、配送スピード）。",
    "definitionSource": "狩野紀昭ら（1984）「魅力的品質と当たり前品質」・品質管理検定（QC検定）公式テキストの品質二元論に基づく。",
    "plainSummary": "「良ければ良いほど嬉しく、悪ければ悪いほどガッカリする」という、いちばん素直な比例関係の品質。燃費・電池持ち・待ち時間の短さなど、カタログのスペック比較でライバルと真っ向勝負になるポイントです。",
    "certifications": [
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "one-dimensional-quality-concept",
      "lead": "一元的品質"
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
            "label": "当たり前品質",
            "href": "/guides/engineer/must-be-quality"
          },
          {
            "label": "魅力的品質",
            "href": "/guides/engineer/attractive-quality"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "設計品質",
            "href": "/guides/engineer/qfd#design-quality"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「スペック競争（一元的品質）だけで勝てる」の落とし穴",
        "cueQuestion": "お客さんは燃費が良いほど喜ぶんだから、他社より1km/Lでも高くするスペック競争だけに全力を注げば勝てるよね？",
        "aiAnswer": "一元的品質は顧客も競合もわかりやすく比較できるぶん、同じ土俵での価格・スペック消耗戦になりやすいんだ。当たり前の土台を守りつつ、一元的品質は競争力ある水準を押さえ、差別化は『魅力的品質』で仕掛けるバランス設計が大切だよ。",
        "questionConclusion": "スペック競争だけだと利益が削れる",
        "points": [
          "一元的品質は顧客が言葉で要望しやすく（顕在ニーズ）、競合とのスペック比較の主戦場になりやすい。",
          "コスト度外視で一元的品質だけを追い続けると過剰品質・消耗戦に陥るため、当たり前品質・魅力的品質との配分が鍵。"
        ],
        "questionFigure": {
          "asset": "one-dimensional-quality-q1",
          "alt": "数値を1でも上回れば勝てる！"
        },
        "answerFigure": {
          "asset": "one-dimensional-quality-a1",
          "alt": "3つの品質を役割分担しよう！　一元的品質は標準戦、差別化は魅力で"
        }
      },
      {
        "perspective": "視点2：「一元的品質」も時代とともに変化する",
        "cueQuestion": "スマホの電池持ちやカメラ画素数って、昔も今もずっと一元的品質のままだよね？",
        "aiAnswer": "実は品質要素はライフサイクルで移り変わるんだ。最初は『あると驚く（魅力的品質）』だった機能が、普及すると『高いほど良い（一元的品質）』になり、やがて『できて当然（当たり前品質）』へ沈んでいく。だから定期的な顧客調査で今の立ち位置を見直す必要があるんだよ。",
        "questionConclusion": "品質の分類は時間とともに動く",
        "points": [
          "品質要素は固定ではなく、技術普及と顧客の慣れによって「魅力的品質 → 一元的品質 → 当たり前品質」へと移行する。",
          "競合に追いつかれた一元的品質を見極め、次の魅力的品質へ投資を移す視点が商品企画では不可欠。"
        ],
        "questionFigure": {
          "asset": "one-dimensional-quality-q2",
          "alt": "良いほど喜ばれるのは永遠！"
        },
        "answerFigure": {
          "asset": "one-dimensional-quality-a2",
          "alt": "魅力→一元→当たり前へ移行！　魅力は一元化し、やがて当たり前へ"
        }
      }
    ],
    "quizzes": [
      {
        "question": "品質二元論（狩野モデル）における「一元的品質」の特徴として正しいものはどれか。",
        "choices": [
          "充足すればするほど満足が高まり、不足すればするほど不満が大きくなる",
          "充足しても満足は上がらず、不足したときにだけ強い不満が生じる",
          "不足していても不満は生じず、充足したときにだけ大きな満足が生じる"
        ],
        "answerIndex": 0,
        "explanation": "一元的品質は、物理的充足度と顧客満足度が比例（右上がりの直線関係）する品質要素です。Bは当たり前品質、Cは魅力的品質の説明です。"
      },
      {
        "question": "品質二元論において、技術の普及や顧客の慣れに伴って起きる品質要素の一般的な変化の順序として正しいものはどれか。",
        "choices": [
          "魅力的品質 → 一元的品質 → 当たり前品質",
          "当たり前品質 → 一元的品質 → 魅力的品質",
          "一元的品質 → 魅力的品質 → 当たり前品質"
        ],
        "answerIndex": 0,
        "explanation": "登場当初は驚きを与える「魅力的品質」も、他社が追随して普及するにつれて比較対象となる「一元的品質」になり、最終的には備わって当然の「当たり前品質」へ移行します。"
      }
    ],
    "related": {
      "prerequisites": [
        "kano-model"
      ],
      "extensions": [
        "must-be-quality",
        "attractive-quality",
        "term-003"
      ]
    }
  }
};
