export default {
  "id": "substitute-characteristic",
  "title": "代用特性",
  "href": "/guides/qc/substitute-characteristic",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [
    "production",
    "data"
  ],
  "registeredOn": "2026-12-21",
  "number": 507,
  "summary": "代用特性を、真の特性との対応、測定の客観化、工程管理の安定化の観点から整理します。",
  "unified_group": "品質概念・企画設計（QFD/VE/DR）",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [
      "production",
      "data"
    ],
    "themeTags": [
      "qms",
      "methods"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Substitute Characteristic"
    ]
  },
  "related": [
    {
      "id": "term-001",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "correlation-analysis",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-004",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "代用特性",
    "english": "Substitute Characteristic",
    "plainSummary": "代用特性を、真の特性との対応、測定の客観化、工程管理の安定化の観点から整理します。",
    "formalDefinition": "顧客が本来求める「真の特性」を直接測定・評価しにくい場合に、その代わりとして設計や工程管理に用いる測定可能な物理的・化学的指標。",
    "definitionComparisons": [
      [
        "真の特性との違い",
        "真の特性は「おいしさ」「乗り心地」など顧客価値そのもの、代用特性は「糖度」「振動減衰率」など工場で測れる代替指標。"
      ],
      [
        "管理上の注意点",
        "代用特性が規格内でも、真の特性との相関が弱ければ顧客不満につながるため定期的な検証が必要。"
      ]
    ],
    "certifications": [
      {
        "certId": "pe-ie"
      },
      {
        "certId": "qc-kentei"
      }
    ],
    "diagram": {
      "kind": "illustration",
      "lead": "おいしさと糖度の対応を、官能評価と測定で確かめる。",
      "asset": "substitute-characteristic",
      "alt": "果実のおいしさを糖度で代用し、両者の関係を検証する。"
    },
    "dialogue": [
      {
        "perspective": "視点1：品質設計の目線",
        "cueQuestion": "「『使いやすさ』とか『おいしさ』って、そのままじゃ工場の検査で測れないキュ！\nだから代わりに測れる数値に置き換えるのが代用特性だキュ。」",
        "aiAnswer": "「数値で管理できるのは便利だけど、代用特性の数値を良くすること自体が目的化しないよう注意が必要ピヨ。\n常に顧客が求める『真の特性』とズレていないか確認するピヨ。」",
        "points": [
          "測定コストの削減や検査の自動化を実現するために不可欠な考え方です。"
        ]
      },
      {
        "perspective": "視点2：工程管理・見直しの目線",
        "cueQuestion": "「一度決めた代用特性が規格どおりなら、お客さんは絶対に満足してくれるキュ？」",
        "aiAnswer": "「市場の好みや使い方が変わると、昔の代用特性では真の特性を捉えきれなくなることがあるピヨ。\nクレーム情報や官能評価と照らし合わせて、定期的に結びつきを点検するピヨ。」",
        "points": [
          "相関分析や品質機能展開（QFD）を使い、真の特性との連動性を継続的に確認します。"
        ]
      }
    ],
    "practice": [
      "検査の客観化：主観に頼っていた官能評価を物理指標へ置き換え、==検査員による判定ブレ==をなくす。",
      "工程内の早期監視：出荷前の破壊検査に代わる非破壊指標を設定し、==量産中の異常を早期検知==する。",
      "設計仕様への展開：顧客の曖昧な要望を数値要件へ翻訳し、==設計部門と製造部門の共通言語==をつくる。",
      "市場クレームの検証：規格合格品で不満が出た際に、==代用特性の選定ズレ==がないか見直す。"
    ],
    "quizzes": [
      {
        "question": "品質管理において「代用特性」を設定する際に、最も重視すべきことはどれですか。",
        "choices": [
          "顧客が本来求める真の特性と強い関連性があること",
          "測定する人によって結果が大きく変わる主観的な指標であること",
          "一度設定したら市場の変化があっても二度と見直さないこと"
        ],
        "answerIndex": 0,
        "explanation": "代用特性は真の特性を客観的に管理するための指標です。真の特性との関連性が弱いと、代用特性を管理しても本来の品質向上につながりません。"
      },
      {
        "question": "製品が代用特性の規格をすべて満たしているのに顧客から不満が出た場合、まず疑うべきことはどれですか。",
        "choices": [
          "設定した代用特性が顧客の求める真の特性を十分に反映できていないこと",
          "工場の測定器が客観的な数値を出力しすぎていること",
          "顧客が製品の検査方法を理解していないこと"
        ],
        "answerIndex": 0,
        "explanation": "規格内でも不満が出る場合は、代用特性と真の特性の結びつきが弱いか、環境変化でズレが生じています。相関の再検証が必要です。"
      }
    ],
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "顧客要求",
            "termId": "term-001"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "相関分析",
            "termId": "correlation-analysis"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "品質機能展開（QFD）",
            "termId": "term-004"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-001"
      ],
      "extensions": [
        "correlation-analysis",
        "term-004"
      ]
    }
  }
};
