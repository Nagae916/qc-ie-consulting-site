export default {
  "id": "term-004",
  "title": "品質機能展開（QFD）",
  "featuredOnMap": true,
  "category": "quality",
  "summary": "顧客要求を設計品質へ展開する",
  "domainId": "design-qa",
  "secondaryDomains": ["customer-service"],
  "registeredOn": null,
  "href": "/guides/engineer/qfd",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "plan",
      "design"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "Quality Function Deployment",
      "QFD",
      "品質機能展開"
    ]
  },
  "related": [
    {
      "id": "term-001",
      "role": "companion",
      "reason": "聞き取った要望を、品質表で測れる特性へつなげられます。"
    },
    {
      "id": "term-002",
      "role": "companion",
      "reason": "利用者の言葉が品質表の行になるため、要望をどう整理するかが見えます。"
    },
    {
      "id": "term-005",
      "role": "companion",
      "reason": "品質表の交点で、どの品質特性が一つの要求を確かめるか読めます。"
    }
  ],
  "platform": {
    "format": "compact",
    "term": "品質機能展開（QFD）",
    "english": "Quality Function Deployment",
    "plainSummary": "顧客要求を設計品質へ展開する",
    "formalDefinition": "顧客のあいまいな要望（要求品質）を、設計や製造が測定・管理できる技術指標（品質特性）へ体系的に変換・展開する手法（Quality Function Deployment）。",
    "definitionComparisons": [
      [
        "中核ツール",
        "「品質の家（House of Quality）」と呼ばれる二元表で、顧客要求と技術特性の関連度・競合比較・特性間のトレードオフ・設計目標値を一枚に整理する。"
      ]
    ],
    "certifications": [],
    "diagram": {
      "kind": "illustration",
      "asset": "qfd-house",
      "lead": "品質の家（House of Quality）",
      "alt": "要求品質（顧客の声）と品質特性（設計指標）の関係マトリクス（◎○△）、特性間のトレードオフ、設計目標値"
    },
    "dialogue": [
      {
        "perspective": "視点1：顧客・企画の目線（要求品質→品質特性）",
        "cueQuestion": "お客さんが「軽くて持ちやすいのがいい」って言ってるなら、そのまま設計に伝えればいいんじゃないのキュ？\nわざわざ複雑な表にまとめる意味がピンとこないキュ。",
        "aiAnswer": "「持ちやすい」だけだと、人によって解釈がバラバラになっちゃうピヨ！\nQFDでは、お客さんの言葉（要求品質）を「本体重量」「グリップ径」「重心位置」みたいに測れる数値（品質特性）へ翻訳するピヨ。これで企画・設計・製造の認識ズレを防げるピヨ。",
        "points": [
          "顧客の要望は抽象的、設計の仕様は定量的です。この間を漏れなくつなぐ翻訳機がQFDの役割です。"
        ]
      },
      {
        "perspective": "視点2：設計・品質保証の目線（トレードオフと設計品質）",
        "cueQuestion": "なるほどキュ！でも全部の要望を満点にしようとすると、コストも納期も破綻しそうキュ。\nどこを優先して設計すればいいか迷うキュ。",
        "aiAnswer": "そこで効くのが品質の家の「屋根」と重要度の重みづけピヨ！\n「軽くしたい」と「頑丈にしたい」みたいな矛盾（トレードオフ）を開発初期に洗い出して、お客さんの満足に直結する設計品質へ資源を集中させるピヨ。",
        "points": [
          "試作や量産に入ってからの設計変更は莫大なコストがかかります。上流で矛盾と優先順位を見極めるフロントローディングにQFDが威力を発揮します。"
        ]
      }
    ],
    "practice": [
      "新製品・新サービスの企画設計：顧客インタビューやVOC（顧客の声）を==仕様書・設計目標値==へ漏れなく落とし込む。",
      "部門間の合意形成：営業・企画・設計・品質保証・生産技術が「品質の家」を囲み、==優先すべき品質特性と妥協点==を合意する。",
      "品質設計から工程設計への展開：決まった設計品質を==部品特性・工程管理項目==へ展開し、量産時の重要管理ポイントを明確化する。"
    ],
    "quizzes": [
      {
        "question": "製品開発の初期段階で品質機能展開を活用する最大のメリットとして最も適切なものはどれですか。",
        "choices": [
          "顧客の要望と設計の数値目標を対応づけ、仕様の抜け漏れや特性同士の矛盾を事前に見つけられる",
          "製造ラインの稼働後に発生した不良品だけを自動で選別し、出荷検査の時間を短縮できる",
          "顧客の要望をすべて同じ優先度で扱い、原価を気にせず最高スペックの部品を採用できる"
        ],
        "answerIndex": 0,
        "explanation": "品質機能展開は開発の上流で顧客の要求品質を定量的な品質特性へ変換し、重要度と特性同士のトレードオフを見極めることで手戻りを防ぎます。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "顧客要求",
            "termId": "term-001"
          },
          {
            "label": "要求品質",
            "termId": "term-002"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "品質機能展開（QFD）",
            "termId": "term-004"
          },
          {
            "label": "設計品質",
            "termId": "term-003"
          },
          {
            "label": "品質特性",
            "termId": "term-005"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "FMEA",
            "termId": "term-074"
          },
          {
            "label": "デザインレビュー",
            "termId": "term-073"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "TQM",
            "termId": "term-255"
          },
          {
            "label": "サービスの4つの特性（IHIP）",
            "termId": "service-characteristics"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-001",
        "term-002"
      ],
      "extensions": [
        "term-074",
        "term-073",
        "term-255",
        "service-characteristics"
      ]
    }
  }
};
