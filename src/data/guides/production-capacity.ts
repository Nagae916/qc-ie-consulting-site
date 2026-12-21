export default {
  "id": "production-capacity",
  "title": "生産能力",
  "href": "/guides/engineer/production-capacity",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": [
    "management"
  ],
  "registeredOn": "2026-12-21",
  "number": 513,
  "summary": "生産能力を、設備・人員の最大処理量、負荷計画、ボトルネック管理の観点から整理します。",
  "unified_group": "生産計画・工程管理（MRP/TOC）",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Production Capacity"
    ]
  },
  "related": [
    {
      "id": "term-006",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-007",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-094",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "生産能力",
    "english": "Production Capacity",
    "plainSummary": "生産能力を、設備・人員の最大処理量、負荷計画、ボトルネック管理の観点から整理します。",
    "formalDefinition": "一定の期間（1時間・1日・1ヶ月など）において、工場や工程・設備・人員が標準的な条件のもとで生産できる最大の製品量または作業時間。生産計画における「負荷と能力のバランス（余力管理）」の基準となる。",
    "definitionComparisons": [
      [
        "理論能力と実効能力",
        "理論能力は停止や段取りを一切考えない最大値、実効能力は段取り替えや保全・休憩を織り込んだ現実的な生産可能量。"
      ],
      [
        "ボトルネックと全体能力",
        "工場全体の生産能力は各工程の平均ではなく、最も処理能力が低い「ボトルネック工程」の能力で決まる。"
      ]
    ],
    "certifications": [
      {
        "certId": "pe-ie"
      },
      {
        "certId": "biz-career-production"
      }
    ],
    "diagram": {
      "kind": "illustration",
      "lead": "直列工程の処理能力を比べ、全体の生産量を決める工程を見つける。",
      "asset": "production-capacity",
      "alt": "毎時100個・60個・80個の直列工程では、最も能力が低い工程が全体を毎時60個に制約する。"
    },
    "dialogue": [
      {
        "perspective": "視点1：現場・生産計画の目線",
        "cueQuestion": "「設備のカタログに『1時間あたり100個作れる』って書いてあるから、8時間で800個作る計画を立てればいいキュ！」",
        "aiAnswer": "「カタログ値は段取り替えやチョコ停を含まない『理論能力』ピヨ！\nそのまま計画に使うと毎日残業しても終わらなくなるから、現場の実態を踏まえた『実効能力』で計画を組むピヨ。」",
        "points": [
          "能力見積もりの甘さは、仕掛品の滞留と納期遅れを連鎖的に引き起こします。"
        ]
      },
      {
        "perspective": "視点2：制約管理・改善の目線",
        "cueQuestion": "「工場全体の生産能力を上げたいなら、全部の機械を最新型に入れ替えるしかないキュ？」",
        "aiAnswer": "「工場全体の能力は、一番処理が遅い『ボトルネック工程』の能力で決まるピヨ。\nまずはボトルネックの段取り時間短縮や稼働率向上に集中投資するのが一番コスパが良いピヨ。」",
        "points": [
          "能力不足の解消は「設備増設」だけでなく、段取り短縮・多能工化・外注活用など複数手段で検討します。"
        ]
      }
    ],
    "practice": [
      "負荷と能力の平準化：受注予定（負荷）と工程の能力を突き合わせ、==残業や外注が必要な時期==を事前に把握する。",
      "ボトルネックの特定：各工程の処理能力を比較し、==ライン全体のスループットを縛る工程==へ改善資源を集中する。",
      "設備投資の判断：中長期の需要予測と現在の実効能力を比べ、==増設やライン刷新の適切な時期==を見極める。",
      "多能工化と柔軟性向上：特定の作業者に依存する工程を標準化・多能工化し、==欠員や急な増産にも耐えられる能力==を確保する。"
    ],
    "quizzes": [
      {
        "question": "工場の生産計画を立てる際、「生産能力」の捉え方として最も適切なものはどれですか。",
        "choices": [
          "段取り替えや保全などのロスを織り込んだ実効能力を基準に負荷とバランスを取る",
          "設備のカタログに記載された理論上の最大値をそのまま日々の生産目標に設定する",
          "最も処理が速い工程の能力を工場全体の生産能力とみなして受注を引き受ける"
        ],
        "answerIndex": 0,
        "explanation": "現場には段取り替え・休憩・点検などの時間が必ず発生します。現実的な「実効能力」を把握し、さらに最も能力が低いボトルネック工程を基準に計画を組むことが不可欠です。"
      },
      {
        "question": "複数の工程が直列に並んだ工場において、工場全体の生産能力を決定づけるのはどの工程ですか。",
        "choices": [
          "最も処理能力が低いボトルネック工程",
          "最も処理スピードが速い最新鋭の工程",
          "最初に入口となる第1工程"
        ],
        "answerIndex": 0,
        "explanation": "どれほど前後の工程が速くても、最も能力が低いボトルネック工程以上には完成品を送り出せません。"
      }
    ],
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "生産計画",
            "termId": "term-006"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "工程管理",
            "termId": "term-007"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "TOC理論",
            "termId": "term-094"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-006"
      ],
      "extensions": [
        "term-007",
        "term-094"
      ]
    }
  }
};
