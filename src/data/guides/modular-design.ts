export default {
  "id": "modular-design",
  "title": "モジュラー設計",
  "href": "/guides/engineer/modular-design",
  "category": "quality",
  "domainId": "design-qa",
  "registeredOn": "2026-12-09",
  "number": 111,
  "summary": "パソコンの自作やレゴブロックのように、接続の規格をそろえた「機能パーツ（モジュール）」を組み合わせる設計法。",
  "unified_group": "品質概念・企画設計（QFD/VE/DR）",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "design"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Modular Design"
    ]
  },
  "related": [
    {
      "id": "term-045",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "term-072",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-050",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "モジュラー設計",
    "english": "Modular Design",
    "formalDefinition": "製品を構成する機能ごとの部品群を独立した単位（モジュール）に分割し、モジュール間の接続仕様（インターフェース）を標準化することで、組み合わせによる多様な製品展開や開発・生産の効率化を図る設計アーキテクチャ。",
    "definitionSource": "中小企業診断士（運営管理）・技術士（経営工学部門）・製品アーキテクチャ論（モジュラー型 vs インテグラル型）に基づく。",
    "plainSummary": "パソコンの自作やレゴブロックのように、接続の規格をそろえた「機能パーツ（モジュール）」を組み合わせる設計法。部品の共通化が進んで安く速くバリエーションを増やせる一方、極限の小型化や一体感では「すり合わせ設計」に譲る面もあります。",
    "certifications": [
      { "certId": "pe-ie" },
      { "certId": "sme-consultant" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "modular-design-concept",
      "lead": "モジュラー設計"
    },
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
            "label": "すり合わせ設計",
            "termId": "integral-architecture"
          },
          {
            "label": "DFM/DFA",
            "termId": "term-072"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "多品種混流生産",
            "termId": "term-050"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「モジュラー設計は常に最強」ではない——すり合わせ設計との使い分け",
        "cueQuestion": "部品を共通化できて安く速く作れるなら、自動車も精密機器も全部モジュラー設計にすればいいんじゃないの？",
        "aiAnswer": "モジュラー設計はコスト削減や多品種展開に強い反面、接続部の規格を守るぶん『わずかな隙間や余分な重さ』が出やすく、他社に真似されやすい（コモディティ化）弱点もあるんだ。極限の軽量化・静音性・乗り心地など全体最適が必要な領域は『すり合わせ設計』が強いんだよ。",
        "questionConclusion": "万能ではなく得手不得手がある",
        "points": [
          "モジュラー設計は部品共通化・開発短縮・保守交換の容易さに優れるが、模倣されやすく価格競争に陥りやすい側面がある。",
          "製品全体の極限性能や独自性で差別化する部分は「すり合わせ」、標準化してよい部分は「モジュラー」と使い分ける戦略が重要。"
        ],
        "questionFigure": {
          "asset": "modular-design-q1",
          "alt": "ぜんぶブロック化すれば完璧！"
        },
        "answerFigure": {
          "asset": "modular-design-a1",
          "alt": "狙う価値でアーキテクチャを選ぶ！　競争力の源泉で使い分ける"
        }
      },
      {
        "perspective": "視点2：モジュラー設計の成否を決めるのは「インターフェースの標準化」",
        "cueQuestion": "部品をいくつかの塊に分けさえすれば、それでモジュラー設計は完成だよね？",
        "aiAnswer": "一番肝心なのは、モジュール同士をつなぐ『インターフェース（寸法・電気信号・通信規格・固定穴）』をきっちりルール化して固定すること！ここが標準化されて初めて、中身を独立して改良したり、工場で多品種を混流生産したりできるようになるんだよ。",
        "questionConclusion": "繋ぎ目がバラバラでは無意味",
        "points": [
          "モジュラー設計の核心は「機能の独立性」と「モジュール間インターフェースの厳密な標準化」。",
          "接続仕様を固定することで、特定モジュールだけの独立アップデート、部品在庫削減、故障時のユニット交換が可能になる。"
        ],
        "questionFigure": {
          "asset": "modular-design-q2",
          "alt": "塊に分けたのに繋がらない…！"
        },
        "answerFigure": {
          "asset": "modular-design-a2",
          "alt": "接続規格を揃えれば差し替え自在！　インターフェース標準化が命"
        }
      }
    ],
    "quizzes": [
      {
        "question": "モジュラー設計の特徴として、最も適切な説明はどれか。",
        "choices": [
          "機能ごとの独立したユニットを標準化された接続仕様で組み合わせることで、多品種展開や部品共通化を容易にする",
          "製品全体の部品同士を専用形状で密接に相互調整し、1機種ごとにすべて新規設計する",
          "接続部の規格を意図的に毎回変更し、修理時のユニット交換を不可能にする"
        ],
        "answerIndex": 0,
        "explanation": "モジュラー設計は機能単位の独立性と標準インターフェースによって、組み合わせによる多様な製品展開、開発・生産の効率化、保守性向上を実現します。"
      },
      {
        "question": "モジュラー設計を採用する際の経営・戦略上の注意点として、最も適切なものはどれか。",
        "choices": [
          "規格が標準化されるため他社にも模倣されやすく、価格競争（コモディティ化）に陥るリスクがある",
          "部品の種類が極端に増えるため、在庫管理や組み立て作業が必ず複雑になる",
          "製品の故障時に一部ユニットだけを交換することができず、必ず本体ごとの廃棄になる"
        ],
        "answerIndex": 0,
        "explanation": "モジュラー化は効率とスピードに優れる一方、すり合わせ設計に比べて技術的模倣が容易になりやすいため、差別化の核となる領域をどこに置くかが重要になります。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-045"
      ],
      "extensions": [
        "term-072",
        "term-050"
      ]
    }
  }
};
