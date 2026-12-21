export default {
  "id": "fraction-nonconforming",
  "title": "不適合品率",
  "href": "/guides/engineer/fraction-nonconforming",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [
    "design-qa",
    "production"
  ],
  "registeredOn": "2026-12-21",
  "number": 511,
  "summary": "不適合品率を、JIS標準用語の定義、不適合数との区別、p管理図による工程監視の観点から整理します。",
  "unified_group": "SPC（管理図・工程能力）・多変量解析",
  "index": {
    "field": "data",
    "theme": "methods",
    "secondary": [
      "quality",
      "production"
    ],
    "themeTags": [
      "methods",
      "qms"
    ],
    "processTags": [
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Fraction Nonconforming"
    ]
  },
  "related": [
    {
      "id": "sampling-methods",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-008",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-041",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "不適合品率",
    "english": "Fraction Nonconforming",
    "plainSummary": "不適合品率を、JIS標準用語の定義、不適合数との区別、p管理図による工程監視の観点から整理します。",
    "formalDefinition": "検査した製品の総数（サンプル数やロットサイズ）のうち、規格や要求事項を満たさない「不適合品」が占める割合。従来の「不良率」にあたるJIS Z 8101の標準用語。",
    "definitionComparisons": [
      [
        "不適合品率と不適合数",
        "不適合品率は「NG品の個数ベース（1個にキズが3箇所あっても1個）」、不適合数は「キズや欠点の箇所数ベース（3件）」。"
      ],
      [
        "適用する統計モデルと管理図",
        "不適合品率は二項分布に従うため「p管理図・np管理図」、単位あたり不適合数はポアソン分布に従うため「u管理図・c管理図」を使う。"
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
      "lead": "同じ製品のキズを、製品単位と箇所単位で数え分ける。",
      "asset": "fraction-nonconforming",
      "alt": "検査した10個のうち1個にキズが3箇所。不適合品率は10％、不適合数は3件。"
    },
    "dialogue": [
      {
        "perspective": "視点1：JIS用語・数え方の目線",
        "cueQuestion": "「昔は『不良率』って言ってたけど、今の品質管理では『不適合品率』って呼ぶのが正式だキュ！\n1個の中にキズが何個あっても、不適合品は1個として数えるキュ。」",
        "aiAnswer": "「『不良』だと製品そのものがダメな印象を与えるけど、『不適合』は要求事項を満たしていない状態を指すピヨ。\n検査の現場では定義を正確に揃えることが大切ピヨ。」",
        "points": [
          "良品・不適合品の2値（合否）で判定する計数値データの代表指標です。"
        ]
      },
      {
        "perspective": "視点2：管理図の使い分け目線",
        "cueQuestion": "「塗装のキズを管理したいときも、全部まとめて不適合品率のp管理図を使えばいいキュ？」",
        "aiAnswer": "「大きなパネルや長い布のように『1単位あたりのキズの数』を数えるときは、不適合数のu管理図やc管理図のほうが的確ピヨ。\n個数ベースか欠点数ベースかで統計モデルが変わるピヨ。」",
        "points": [
          "データの性質（二項分布かポアソン分布か）を見極めることが、正しい工程監視の第一歩です。"
        ]
      }
    ],
    "practice": [
      "工程の安定性監視：日次やロットごとの不適合品率をp管理図にプロットし、==工程の異常変動を早期発見==する。",
      "抜取検査の設計：受け入れロットの合格品質限界を不適合品率で定め、==検査コストと流出リスクのバランス==を取る。",
      "改善効果の定量評価：対策前後で不適合品率の差を統計的に検定し、==改善が偶然でないこと==を証明する。",
      "品質コストの試算：不適合品率と製造原価を掛け合わせ、==廃棄や手直しによる損失額==を経営層へ示す。"
    ],
    "quizzes": [
      {
        "question": "品質管理における「不適合品率」と「不適合数」の違いに関する説明として、正しいものはどれですか。",
        "choices": [
          "製品1個に複数のキズがあっても不適合品率の計算では不適合品1個として数える",
          "不適合品率は製品の重さの合計を検査時間で割って算出する",
          "不適合品率と不適合数はまったく同じ意味であり区別する必要はない"
        ],
        "answerIndex": 0,
        "explanation": "不適合品率は「不適合品の個数」を検査総数で割って求めます。1個の製品に複数の欠点があっても不適合品は1個としてカウントします。"
      },
      {
        "question": "ロットごとの「不適合品率」の推移を時系列で監視するために用いる管理図として、適切なものはどれですか。",
        "choices": [
          "p管理図",
          "u管理図",
          "c管理図"
        ],
        "answerIndex": 0,
        "explanation": "不適合品率（二項分布）の監視にはp管理図を用います。u管理図・c管理図は欠点の数（ポアソン分布）を監視する管理図です。"
      }
    ],
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "標本抽出法（単純無作為・層別・集落）",
            "termId": "sampling-methods"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "管理図",
            "termId": "term-008"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "品質KPI",
            "termId": "term-041"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "sampling-methods"
      ],
      "extensions": [
        "term-008",
        "term-041"
      ]
    }
  }
};
