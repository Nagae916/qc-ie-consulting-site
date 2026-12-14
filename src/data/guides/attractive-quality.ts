export default {
  "id": "attractive-quality",
  "title": "魅力的品質",
  "href": "/guides/engineer/attractive-quality",
  "category": "quality",
  "domainId": "customer-service",
  "secondaryDomains": ["design-qa"],
  "summary": "なくても怒られないが、あると「これ欲しかった！」と感動して選ばれる「加点方式のキラー価値」。",
  "registeredOn": "2026-12-03",
  "number": 319,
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
      "Attractive Quality"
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
    }
  ],
  "platform": {
    "term": "魅力的品質",
    "english": "Attractive Quality",
    "formalDefinition": "品質二元論（狩野モデル）における品質分類の一つで、充足されていれば顧客に強い満足や感動を与える一方、不充足であっても顧客がまだ期待していないため不満にはつながらない差別化・価値創造型の品質要素。",
    "definitionSource": "狩野紀昭ほか（1984）「魅力的品質と当たり前品質」『品質』Vol.14 No.2",
    "plainSummary": "なくても怒られないが、あると「これ欲しかった！」と感動して選ばれる「加点方式のキラー価値」。",
    "certifications": [
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "attractive-quality-concept",
      "lead": "魅力的品質の加点カーブと陳腐化"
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
            "label": "感性品質（準備中）"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "商品企画七つ道具（P7）（準備中）"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：魅力的品質はお客様に「何が欲しいですか？」と聞けば見つかるか？",
        "cueQuestion": "魅力的品質を作るなら、お客様に「どんな新機能が欲しいですか？」ってアンケートで直接聞けば一発で分かるキュ！",
        "questionConclusion": "直接聞いても既存製品の延長しか出てこない",
        "aiAnswer": "それが、お客様自身もまだ経験していない価値は言葉にできないことが多いピヨ。\n直接聞くと「もっと安く」「もっと速く」といった今あるモノの延長（一元的品質）ばかり返ってくるピヨね。\n魅力的品質を見つけるには、お客様が実際に使っている現場を観察して、本人も気づいていない小さな困りごとや潜在ニーズを掘り起こすのが近道ピヨよ。",
        "points": [
          "潜在ニーズの探索：顧客が言葉にできない不便や願望を、行動観察やプロトタイプ検証から見つけ出す。",
          "既存延長からの脱却：スペックの数値競争だけでなく、体験そのものを変える視点が魅力的品質を生む。"
        ],
        "questionFigure": {
          "asset": "attractive-quality-q1",
          "alt": "聞けば画期的案が出る？"
        },
        "answerFigure": {
          "asset": "attractive-quality-a1",
          "alt": "行動観察で潜在ニーズ発掘！　顧客の行動観察から言語化前のニーズを掘り起こす"
        }
      },
      {
        "perspective": "視点2：すごい魅力的品質があれば、多少の不具合は許されるか？",
        "cueQuestion": "とびきり画期的な魅力的品質があれば、ちょっとくらい壊れやすかったり使いにくくても、お客様は喜んで買ってくれるキュ！",
        "questionConclusion": "土台が崩れると魅力は一瞬で台無しになる",
        "aiAnswer": "最初は話題になって売れても、肝心の基本動作でつまずくと「期待外れ」の落差が大きくなって一気に評価が落ちるピヨ。\nたとえば、驚くほど美味しい料理を出す店でも、お皿が汚れていたり注文を忘れられたら二度と行きたくないピヨね。\n魅力的品質は「当たり前品質という土台が満たされていること」を前提に初めて輝くピヨよ。",
        "points": [
          "土台優先の原則：魅力的品質で加点しても、当たり前品質の欠落による大きな減点は相殺できない。",
          "企画と保証の連携：新しい価値（魅力）を企画する段階から、安全性・信頼性（当たり前）を両立させる。"
        ],
        "questionFigure": {
          "asset": "attractive-quality-q2",
          "alt": "魅力でカバーできる？"
        },
        "answerFigure": {
          "asset": "attractive-quality-a2",
          "alt": "当たり前があってこその魅力！　当たり前品質の土台の上で魅力的品質が輝く"
        }
      }
    ],
    "quizzes": [
      {
        "question": "魅力的品質の特徴として最も適切なものはどれか？",
        "choices": [
          "充足すると強い満足を生むが、不充足でも不満にはつながりにくい",
          "充足しても普通と受け止められ、不充足だと強いクレームになる",
          "充足するほどかえって顧客の不満が高まってしまう"
        ],
        "answerIndex": 0,
        "explanation": "魅力的品質は顧客の期待を超える価値であるため、備わっていれば大きく喜ばれ、無くても不満にはなりにくい特徴があります。Bは当たり前品質、Cは逆品質です。"
      },
      {
        "question": "魅力的品質を生み出すためのアプローチとして最も効果的なものはどれか？",
        "choices": [
          "現行製品の不良件数を集計して検査基準を厳しくする",
          "顧客の利用シーンを観察し、言語化されていない潜在ニーズを探る",
          "他社製品と同じ基本機能を同じ価格帯で漏れなく揃える"
        ],
        "answerIndex": 1,
        "explanation": "顧客がまだ気づいていない価値を見つけるには、アンケートでの直接質問や既存仕様の踏襲だけでなく、現場の行動観察や体験分析による潜在ニーズの発掘が有効です。"
      }
    ],
    "related": {
      "prerequisites": [
        "kano-model"
      ],
      "extensions": [
        "must-be-quality"
      ]
    }
  }
};
