export default {
  "id": "job-shop-production",
  "title": "個別生産・ロット生産・連続生産",
  "href": "/guides/engineer/job-shop-production",
  "category": "production",
  "domainId": "production",
  "registeredOn": "2026-12-07",
  "number": 156,
  "summary": "「オーダーメイドの1点もの」「クッキーを天板1枚分まとめて焼く」「ペットボトル飲料を24時間流し続ける」——作る種類の多さと量の違いで、工場の動かし方は大きく3タイプに分かれます。",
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
      "Job Shop / Batch / Continuous Production"
    ]
  },
  "related": [
    {
      "id": "term-006",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "line-production",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "cell-production",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "個別生産・ロット生産・連続生産",
    "english": "Job Shop / Batch / Continuous Production",
    "formalDefinition": "製品の「品種の多さ」と「生産量の大きさ」の組み合わせにより生産方式を分類した3類型。1品ずつ仕様に合わせて作る個別生産、一定数量をまとめて切り替えて作るロット生産（バッチ生産）、少品種を切れ目なく大量に作り続ける連続生産からなる。",
    "definitionSource": "JIS Z 8141（生産管理用語）・ビジネス・キャリア検定（生産管理）の生産形態分類に基づく。",
    "plainSummary": "「オーダーメイドの1点もの」「クッキーを天板1枚分まとめて焼く」「ペットボトル飲料を24時間流し続ける」——作る種類の多さと量の違いで、工場の動かし方は大きく3タイプに分かれます。",
    "certifications": [
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "job-shop-production-concept",
      "lead": "個別生産・ロット生産・連続生産"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "生産計画",
            "href": "/guides/engineer/production-planning"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "ライン生産方式",
            "href": "/guides/engineer/line-production"
          },
          {
            "label": "セル生産方式",
            "href": "/guides/engineer/cell-production"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「大量生産（連続生産）がいちばん効率的」の誤解",
        "cueQuestion": "連続生産がいちばん1個あたりのコストが安いんだから、どんな製品も全部連続生産の専用ラインにしちゃえばいいんじゃない？",
        "aiAnswer": "専用ラインは『同じものを大量に作り続ける』からこそ安いんだ。注文ごとに仕様が違う多品種を専用ラインでやろうとすると、改造費や段取替えの停止時間で大赤字になる。品種と量のバランスに合った方式を選ぶのが生産設計の基本だよ。",
        "questionConclusion": "多品種を流すと専用ラインは止まる",
        "points": [
          "個別生産は「柔軟性（多品種対応）」、連続生産は「低コスト・高生産性（少品種大量）」に強みがある。",
          "自社製品の品種数と生産量に合わない方式を選ぶと、過剰投資や納期遅延の原因になる。"
        ],
        "questionFigure": {
          "asset": "job-shop-production-q1",
          "alt": "専用ラインなら最速・最安のはず！"
        },
        "answerFigure": {
          "asset": "job-shop-production-a1",
          "alt": "品種×量で最適方式が変わる！　柔軟性と単価のトレードオフで選ぶ"
        }
      },
      {
        "perspective": "視点2：ロット生産の最大の敵は「段取替え」と「仕掛在庫」",
        "cueQuestion": "ロット生産って、個別生産と連続生産のいいとこ取りで万能に見えるけど、どんな苦労があるの？",
        "aiAnswer": "ロット生産は、製品Aから製品Bへ切り替える『段取替え時間』が発生するんだ。段取替えが面倒だからと1回のロットを大きくしすぎると、今度は売れ残りや仕掛在庫が山積みになってリードタイムも長くなる。だからこそSMED（段取短縮）で小ロット化するのが重要なんだよ。",
        "questionConclusion": "切り替えと在庫の罠に注意",
        "points": [
          "ロット生産は段取替え時間を減らすためにロットを大きくしがちだが、大ロット化は仕掛在庫とリードタイムを悪化させる。",
          "3類型それぞれで管理の急所が異なる（個別＝日程・進捗管理、ロット＝段取短縮・ロットサイズ、連続＝設備保全・稼働率）。"
        ],
        "questionFigure": {
          "asset": "job-shop-production-q2",
          "alt": "まとめて作れば効率よさそう！"
        },
        "answerFigure": {
          "asset": "job-shop-production-a2",
          "alt": "段取短縮で小ロット化が鍵！　段取時間と在庫量のバランスが命"
        }
      }
    ],
    "quizzes": [
      {
        "question": "受注ごとに仕様が異なる特注機械や大型船舶などに適した生産方式と、その主な特徴の組み合わせとして正しいものはどれか。",
        "choices": [
          "個別生産：汎用設備と熟練技能を活用し、高い柔軟性で多品種少量に対応する",
          "連続生産：専用設備を24時間稼働させ、1個あたりの加工単価を最小化する",
          "ロット生産：同じ仕様の製品を数万個単位で流し、段取替えを完全にゼロにする"
        ],
        "answerIndex": 0,
        "explanation": "特注機械や船舶のような多品種・超少量品は、仕様変更に柔軟に対応できる汎用設備・熟練技能を中心とした個別生産が適しています。"
      },
      {
        "question": "ロット生産において、段取替えの回数を減らす目的でロットサイズを極端に大きくした場合に起こりやすい問題として、最も適切なものはどれか。",
        "choices": [
          "仕掛在庫や製品在庫が増加し、生産リードタイムが長くなる",
          "汎用設備が不要になり、すべての工程で多能工が必要になる",
          "製品ごとの段取替え回数が急増し、設備の稼働率がゼロに近づく"
        ],
        "answerIndex": 0,
        "explanation": "ロットサイズを大きくすると段取回数は減りますが、次の品種を作る待ち時間や完成品の滞留が増え、仕掛在庫・製品在庫の増加とリードタイム長期化を招きます。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-006"
      ],
      "extensions": [
        "line-production",
        "cell-production"
      ]
    }
  }
};
