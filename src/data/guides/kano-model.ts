export default {
  "id": "kano-model",
  "title": "品質二元論",
  "href": "/guides/engineer/kano-model",
  "category": "quality",
  "domainId": "customer-service",
  "secondaryDomains": ["design-qa"],
  "summary": "品質を良くすれば必ず満足度が比例して上がるとは限らない――「欠けると怒られる品質」と「あると感動される品質」を切り分ける地図。",
  "registeredOn": "2026-12-03",
  "number": 317,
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
      "Two-Dimensional Quality (Kano Model)"
    ]
  },
  "related": [
    {
      "id": "term-001",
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
      "id": "term-002",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "品質二元論",
    "english": "Two-Dimensional Quality (Kano Model)",
    "formalDefinition": "品質の「物理的な充足度（客観面）」と顧客の「満足・不満（主観面）」の関係を2次元で捉え、品質要素を主に「当たり前品質」「一元的品質」「魅力的品質」の3つ（加えて無関心品質・逆品質）に分類する理論モデル（提唱者の名から「狩野モデル」とも呼ばれる）。",
    "definitionSource": "狩野紀昭ほか（1984）「魅力的品質と当たり前品質」『品質』Vol.14 No.2",
    "plainSummary": "品質を良くすれば必ず満足度が比例して上がるとは限らない――「欠けると怒られる品質」と「あると感動される品質」を切り分ける地図。",
    "certifications": [
      { "certId": "qc-kentei" },
      { "certId": "sme-consultant" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "kano-model-concept",
      "lead": "品質二元論（狩野モデル）の2次元グラフ"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "顧客要求",
            "href": "/guides/qc/how-to-set-quality-standards#顧客要求"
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
          },
          {
            "label": "要求品質",
            "href": "/guides/engineer/qfd#required-quality"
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
        "perspective": "視点1：欠陥を減らせば、顧客は「大満足」してくれるのか？",
        "cueQuestion": "不良や不具合をゼロにすれば、不満が消えるんだから、お客様はそのまま「大満足！」になってくれるはずキュ？",
        "questionConclusion": "不満がゼロになっても満足とは限らない",
        "aiAnswer": "実は「不満がないこと」と「満足していること」は、一本の線上には並んでいないピヨ。\n電話が途切れない、お湯がちゃんと出るといった「当たり前品質」は、完璧に満たしてもお客様の気持ちは「普通（不満なし）」までしか上がらないピヨね。\n「また買いたい！」と喜んでもらうには、当たり前を守ったうえで、一元的品質や魅力的品質を別に設計する必要があるピヨよ。",
        "points": [
          "品質の二元論：物理的な出来栄え（客観）と顧客の満足感（主観）は必ずしも比例しない。",
          "3分類の使い分け：当たり前品質で減点を防ぎ、一元的品質で競争力を高め、魅力的品質で選ばれる理由を作る。"
        ],
        "questionFigure": {
          "asset": "kano-model-q1",
          "alt": "不満ゼロ＝大満足？"
        },
        "answerFigure": {
          "asset": "kano-model-a1",
          "alt": "不満解消 ≠ 感動！　不満を消す軸と満足を生む軸は別々に設計する"
        }
      },
      {
        "perspective": "視点2：一度「魅力的品質」を作れば、ずっと強みのままでいられるか？",
        "cueQuestion": "ライバルにない画期的な機能を見つけて「魅力的品質」を作れたら、もう何年も安泰で売れ続けるキュ！",
        "questionConclusion": "魅力的品質は時間とともに陳腐化する",
        "aiAnswer": "お客様の慣れと他社の追随はあっという間ピヨ。\nかつてスマホのタッチ操作やWi-Fi対応は感動される「魅力的品質」だったけど、今では付いていないとクレームになる「当たり前品質」へ移り変わっているピヨね。\n品質は「魅力的 → 一元的 → 当たり前」へと時間とともに下に移動するから、定期的に分類を見直し続けるのが重要ピヨよ。",
        "points": [
          "品質のライフサイクル：魅力的品質は市場に普及すると一元的品質を経て、やがて当たり前品質へ移行する。",
          "継続的な価値更新：守るべき標準（当たり前）を広げつつ、次の魅力的品質を探索し続ける仕組みが欠かせない。"
        ],
        "questionFigure": {
          "asset": "kano-model-q2",
          "alt": "ずっと魅力のまま？"
        },
        "answerFigure": {
          "asset": "kano-model-a2",
          "alt": "時間経過で下に移動！　魅力は時間とともに当たり前へライフサイクル変化する"
        }
      }
    ],
    "quizzes": [
      {
        "question": "品質二元論（狩野モデル）において、物理的な充足度と顧客満足度がほぼ比例関係（満たすほど満足し、欠けるほど不満になる）にある品質はどれか？",
        "choices": [
          "当たり前品質",
          "一元的品質",
          "魅力的品質"
        ],
        "answerIndex": 1,
        "explanation": "燃費の良さやバッテリー持ちなど、数値が良くなるほど満足度が上がり、悪くなるほど不満が高まる直線関係が「一元的品質」です。"
      },
      {
        "question": "時間経過や市場への普及に伴う、品質要素の一般的な変化の順序として正しいものはどれか？",
        "choices": [
          "当たり前品質 → 一元的品質 → 魅力的品質",
          "一元的品質 → 魅力的品質 → 当たり前品質",
          "魅力的品質 → 一元的品質 → 当たり前品質"
        ],
        "answerIndex": 2,
        "explanation": "登場時は驚きを生む「魅力的品質」も、他社の追随と顧客の慣れによって比較基準である「一元的品質」になり、やがて無くてはならない「当たり前品質」へと移行します。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-001"
      ],
      "extensions": [
        "must-be-quality",
        "attractive-quality",
        "term-002",
        "term-004"
      ]
    }
  }
};
