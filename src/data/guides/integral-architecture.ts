export default {
  "id": "integral-architecture",
  "title": "すり合わせ設計",
  "href": "/guides/engineer/integral-architecture",
  "category": "quality",
  "domainId": "design-qa",
  "registeredOn": "2026-12-09",
  "number": 112,
  "summary": "既製品のブロックをポンと組み合わせるのではなく、自動車のエンジンと車体のように「この1台のために全部品をミリ単位で息を合わせて仕立てる」オーダーメイド型の設計思想。",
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
      "Integral Architecture"
    ]
  },
  "related": [
    {
      "id": "term-003",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "modular-design",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-004",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-070",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "すり合わせ設計",
    "english": "Integral Architecture",
    "formalDefinition": "製品全体の性能や小型化・軽量化を極限まで引き出すために、部品同士の形状やインターフェースを個別製品ごとに専用設計し、相互に微調整（すり合わせ）しながら最適化する製品アーキテクチャ。",
    "definitionSource": "藤本隆宏『生産マネジメント入門』・技術士（経営工学部門）・中小企業診断士（企業経営理論・運営管理）の製品アーキテクチャ論に基づく。",
    "plainSummary": "既製品のブロックをポンと組み合わせるのではなく、自動車のエンジンと車体のように「この1台のために全部品をミリ単位で息を合わせて仕立てる」オーダーメイド型の設計思想。マネされにくい圧倒的な性能や心地よさが生まれます。",
    "certifications": [
      { "certId": "pe-ie" },
      { "certId": "sme-consultant" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "integral-architecture-concept",
      "lead": "すり合わせ設計"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "設計品質",
            "termId": "term-003"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "モジュラー設計",
            "termId": "modular-design"
          },
          {
            "label": "品質機能展開（QFD）",
            "termId": "term-004"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "エンジニアリングチェーン",
            "termId": "term-070"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「すり合わせ設計＝古くて非効率な設計」という誤解",
        "cueQuestion": "モジュラー設計の方が部品を使い回せて安くて速いなら、すり合わせ設計なんて時代遅れで全部モジュラーに変えればいいんじゃないの？",
        "aiAnswer": "そこがアーキテクチャ選びの醍醐味だよ！モジュラー設計はコストや開発スピードに強いけれど、自動車の乗り心地・燃費や精密機器の小型化みたいに『部品同士の干渉を極限まで詰める性能』では、すり合わせ設計が圧倒的に強いんだ。他社が簡単にマネできない競争優位にもなるよ。",
        "questionConclusion": "標準化だけでは限界がある",
        "points": [
          "すり合わせ設計は部品間の相互作用を緻密に調整することで、小型・軽量・高効率・繊細な操作感など極限の全体性能を引き出せる。",
          "設計ノウハウが組織内の暗黙知として蓄積されるため、競合他社が部品を買い集めて模倣することが難しく、持続的な競争優位になりやすい。"
        ],
        "questionFigure": {
          "asset": "integral-architecture-q1",
          "alt": "全部ブロック化すれば万能でしょ？"
        },
        "answerFigure": {
          "asset": "integral-architecture-a1",
          "alt": "性能と独自性で勝負する武器！　極限性能と模倣困難が強み"
        }
      },
      {
        "perspective": "視点2：すり合わせ設計が抱える「変化の遅さと高コスト」の罠",
        "cueQuestion": "それなら、うちの製品も全部すり合わせ設計にして、徹底的に専用部品で作り込めば最強ってこと？",
        "aiAnswer": "それがすり合わせ設計の弱点なんだ。部品同士が密接に依存し合っているから、1つの仕様変更や部品供給の停止が全体に波及して、開発費もリードタイムも膨らみやすいよ。だから『差別化の核はすり合わせ、それ以外はモジュラー』と使い分けるのが経営工学の鉄則なんだ。",
        "questionConclusion": "変更が波及すると高コスト化",
        "points": [
          "すり合わせ設計は部品間の依存度が高いため、設計変更の波及コストや開発期間が増大し、顧客ニーズの急変に対応しにくい弱点がある。",
          "実務では製品全体を一方に統一せず、差別化の源泉となるコア領域にすり合わせを集中し、周辺領域はモジュラー化する戦略的併用が有効。"
        ],
        "questionFigure": {
          "asset": "integral-architecture-q2",
          "alt": "1か所直すだけで全部やり直し！？"
        },
        "answerFigure": {
          "asset": "integral-architecture-a2",
          "alt": "差別化の核と標準化を切り分ける！　戦略的な使い分けが最適解"
        }
      }
    ],
    "quizzes": [
      {
        "question": "モジュラー設計と比較したときの、すり合わせ設計（インテグラル・アーキテクチャ）の最も代表的な強みはどれか。",
        "choices": [
          "既存の汎用部品をそのまま組み替えるだけで新製品を短期間に量産できる点",
          "部品同士の相互作用を専用に微調整することで、高度な全体性能と他社が模倣しにくい競争優位を生み出せる点",
          "設計部門と製造部門の情報共有を不要にし、すべての工程を完全に独立させられる点"
        ],
        "answerIndex": 1,
        "explanation": "すり合わせ設計は部品間のインターフェースを製品ごとに最適化するため、小型化・高効率などの極限性能や、組織に蓄積された暗黙知による模倣困難性が大きな強みになります。"
      },
      {
        "question": "すり合わせ設計を製品全体に無計画に適用した場合に生じやすい経営上のリスクとして、最も適切なものはどれか。",
        "choices": [
          "部品間の依存関係が密接なため、一部の仕様変更や部品調達難が全体に波及し、開発期間やコストが膨らみやすい",
          "製品構造が単純になりすぎて、競合他社が数日で同じ品質の製品をコピーできてしまう",
          "すべての部品が国際規格で統一されるため、独自ブランドを名乗れなくなる"
        ],
        "answerIndex": 0,
        "explanation": "すり合わせ設計は部品同士が相互依存しているため、変更の波及やサプライチェーン途絶の影響を受けやすく、差別化の核に絞って適用する戦略判断が重要です。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-003"
      ],
      "extensions": [
        "modular-design",
        "term-004",
        "term-070"
      ]
    }
  }
};
