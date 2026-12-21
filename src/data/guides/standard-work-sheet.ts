export default {
  "id": "standard-work-sheet",
  "title": "標準作業書",
  "href": "/guides/engineer/standard-work-sheet",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": [
    "design-qa"
  ],
  "registeredOn": "2026-12-21",
  "number": 510,
  "summary": "標準作業書を、人の動きの最適化、異常の見える化、継続的カイゼンの土台の観点から整理します。",
  "unified_group": "作業管理・IE・レイアウト",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [
      "quality"
    ],
    "themeTags": [
      "planning",
      "qms"
    ],
    "processTags": [
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Standard Work Sheet"
    ]
  },
  "related": [
    {
      "id": "term-045",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "seven-wastes",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "line-production",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "標準作業書",
    "english": "Standard Work Sheet",
    "plainSummary": "標準作業書を、人の動きの最適化、異常の見える化、継続的カイゼンの土台の観点から整理します。",
    "formalDefinition": "人の動きを中心としてムダのない効率的な作業を行うために、作業順序・作業範囲・品質チェック箇所・安全上の注意点・標準手持ち・タクトタイムなどを1枚の図面にまとめた現場帳票。",
    "definitionComparisons": [
      [
        "作業標準書との違い",
        "作業標準書は加工条件や工具の使い方など技術ルールを定める文書、標準作業書はタクトタイムに合わせて「人がどう動いてモノを流すか」を図示する帳票。"
      ],
      [
        "維持と改善の役割",
        "作業者が守るべき現在の基準であると同時に、実作業とのズレから異常やムダを発見して改訂し続ける「改善の出発点」。"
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
      "lead": "工程を回る人の動きに、作業順序と確認箇所を重ねる。",
      "asset": "standard-work-sheet",
      "alt": "取付、加工、検査を巡る作業者の動線と、標準手持ち、タクトタイムの例。"
    },
    "dialogue": [
      {
        "perspective": "視点1：現場掲示・異常発見の目線",
        "cueQuestion": "「標準作業書は『作業者を縛るマニュアル』じゃないキュ！\n今のベストな動きを1枚にまとめて、異常やムダにすぐ気づけるようにする道具だキュ。」",
        "aiAnswer": "「作業場の見やすい場所に掲示してあるから、監督者がパッと見て『いつもと動きが違う』とすぐ気づけるピヨ。\nズレを見つけたら責めるのではなく、なぜズレたかを一緒に改善するピヨ。」",
        "points": [
          "標準作業の3要素（タクトタイム・作業順序・標準手持ち）が一目でわかる構成にします。"
        ]
      },
      {
        "perspective": "視点2：作業標準書との区別・改訂の目線",
        "cueQuestion": "「『標準作業書』と『作業標準書』って名前がそっくりで混乱するキュ！」",
        "aiAnswer": "「テストでも現場でもよく問われるピヨ！\n『標準作業書』は人の動きとラインの流れ、『作業標準書』は温度や締め付けトルクなどの技術条件と整理して覚えるピヨ。」",
        "points": [
          "より良いやり方が見つかったら即座に改訂し、標準のレベルを上げ続けるのが鉄則です。"
        ]
      }
    ],
    "practice": [
      "作業のばらつき低減：作業順序と品質チェック箇所を1枚に図示し、==誰がやっても同じ品質と時間==で仕上げる。",
      "異常の即時検知：現場に掲示した標準作業書と実作業を比べ、==遅れや手待ちなどの異常==をすぐに見つける。",
      "多能工の育成：新人や応援作業者への教育教材として使い、==立ち上げ期間の短縮と安全確保==を図る。",
      "継続的なカイゼン：改善で短縮した動作をすぐに標準作業書へ反映し、==歯止めをかけて元に戻らない==ようにする。"
    ],
    "quizzes": [
      {
        "question": "生産管理における「標準作業書」の役割と運用として、最も適切なものはどれですか。",
        "choices": [
          "現在の最善の作業手順と流れを可視化し異常の発見やさらなる改善の土台にする",
          "一度作成したら現場の状況が変わっても数年間は絶対に改訂しない",
          "管理職のデスクに保管し現場の作業者には見せないようにする"
        ],
        "answerIndex": 0,
        "explanation": "「標準なくして改善なし」のとおり、現時点の最善の手順を現場に掲示して基準を明確にし、ズレやムダを発見して継続的に改訂していくためのツールです。"
      },
      {
        "question": "「標準作業書」と「作業標準書」の違いとして、正しい説明はどれですか。",
        "choices": [
          "標準作業書は人の動きと作業の流れを図示し、作業標準書は加工条件などの技術ルールを定める",
          "標準作業書は事務部門専用であり、作業標準書は工場専用である",
          "両者は呼び方が違うだけで記載内容や目的はまったく同じである"
        ],
        "answerIndex": 0,
        "explanation": "標準作業書はタクトタイム・作業順序・標準手持ちなど「人の動きと流れ」が主役であり、作業標準書は個別の技術条件や品質基準を定めます。"
      }
    ],
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "標準化",
            "termId": "term-045"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "7つのムダ",
            "termId": "seven-wastes"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "ライン生産方式",
            "termId": "line-production"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-045"
      ],
      "extensions": [
        "seven-wastes",
        "line-production"
      ]
    }
  }
};
