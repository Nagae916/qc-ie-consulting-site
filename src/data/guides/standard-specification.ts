export default {
  "id": "standard-specification",
  "title": "標準仕様",
  "href": "/guides/qc/standard-specification",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [
    "production",
    "management"
  ],
  "registeredOn": "2026-12-21",
  "number": 516,
  "summary": "標準仕様を、設計の効率化、品質の安定、特注対応との切り分けの観点から整理します。",
  "unified_group": "品質概念・企画設計（QFD/VE/DR）",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [
      "production"
    ],
    "themeTags": [
      "qms",
      "planning"
    ],
    "processTags": [
      "plan",
      "design"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Standard Specification"
    ]
  },
  "related": [
    {
      "id": "term-003",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-045",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "modular-design",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "標準仕様",
    "english": "Standard Specification",
    "plainSummary": "標準仕様を、設計の効率化、品質の安定、特注対応との切り分けの観点から整理します。",
    "formalDefinition": "製品や部品・サービスにおいて、多くの顧客ニーズに共通して対応できるようあらかじめ定めた基本の設計・性能・寸法・材料などの規定。個別設計（特注仕様）の基準線となる。",
    "definitionComparisons": [
      [
        "標準仕様と特注仕様",
        "標準仕様は量産効果・短納期・品質安定に優れ、特注仕様は個別要件に最適化できる反面、設計工数・リードタイム・コストが増加する。"
      ],
      [
        "定期的なメンテナンス",
        "標準仕様は一度決めて放置すると市場からズレる。特注で頻出する要望を定期的に取り込み、鮮度を保つことが重要。"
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
      "lead": "共通の基本設計を残し、個別の要望に応じて必要な部分だけを変える。",
      "asset": "standard-specification",
      "alt": "標準の基本設計と、追加部品だけを変更した特注仕様との比較。"
    },
    "dialogue": [
      {
        "perspective": "視点1：設計・営業の目線",
        "cueQuestion": "「お客さんの要望を全部聞いて、毎回オーダーメイドで設計したほうが親切で売れるんじゃないかキュ？」",
        "aiAnswer": "「毎回ゼロから設計すると、設計ミスや手配ミスが増えてコストも納期も膨らんでしまうピヨ。\nまずは実績のある『標準仕様』をベースに提案して、本当に必要な部分だけ差分設計するのが賢いやり方ピヨ。」",
        "points": [
          "標準仕様を明確に持つことで、見積もりスピードと品質の再現性が劇的に高まります。"
        ]
      },
      {
        "perspective": "視点2：品質・コスト管理の目線",
        "cueQuestion": "「でも、お客さんごとに微妙な変更をどんどん受け入れていたら、いつの間にか標準仕様が何だかわからなくなったキュ…」",
        "aiAnswer": "「それが一番怖い『仕様の野放し』ピヨ！\n特注品は採算や保守部品の管理まで含めてルール化し、よく出る要望は定期的に標準仕様へ取り込んでメンテナンスすることが大切ピヨ。」",
        "points": [
          "標準仕様は固定して放置するのではなく、市場ニーズの変化に合わせて定期改訂することで競争力を保ちます。"
        ]
      }
    ],
    "practice": [
      "設計工数とコストの削減：実績のある基本設計を再利用することで、==新規設計の手間と初期不良リスク==を大幅に抑える。",
      "営業と製造の認識統一：標準で提供できる範囲とオプション・特注の境界を明文化し、==見積もり時の仕様漏れや手戻り==を防ぐ。",
      "部品の共通化と調達力強化：標準仕様に紐づく部品を集約することで、==ボリュームディスカウントと在庫圧縮==を実現する。",
      "保守・アフターサービスの効率化：出荷製品の仕様を標準範囲へ集約することで、==補修部品の在庫管理と修理対応==を迅速化する。"
    ],
    "quizzes": [
      {
        "question": "ものづくりやサービス設計において「標準仕様」を整備・運用する主なメリットとして、最も適切なものはどれですか。",
        "choices": [
          "実績ある基本設計を再利用でき、設計工数の削減と品質の安定および短納期化を図れる",
          "顧客からの個別要望や市場の変化を一切聞かずに、製品を永久に同じ形のまま放置できる",
          "すべての案件で毎回ゼロから新しい部品を設計するため、部品点数を最大限に増やせる"
        ],
        "answerIndex": 0,
        "explanation": "標準仕様をベースにすることで、設計・調達・製造のムダや初期不良リスクを抑えつつ、本当に付加価値の高い差別化ポイントへリソースを集中できます。"
      },
      {
        "question": "標準仕様を運用するうえで、特注要望が増えて現場が混乱するのを防ぐために最も有効な対策はどれですか。",
        "choices": [
          "特注対応の採算ルールを明確にし、頻出する要望は定期的に標準仕様へ取り込む",
          "顧客からの特注要望は内容を問わずすべて無料で無制限に引き受ける",
          "標準仕様の書類を営業部門には共有せず、設計部門だけで保管する"
        ],
        "answerIndex": 0,
        "explanation": "特注の線引きを明確にしつつ、よく出る要望を標準仕様へ昇格させることで、顧客対応と効率の両立ができます。"
      }
    ],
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
            "label": "標準化",
            "termId": "term-045"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "モジュラー設計",
            "termId": "modular-design"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-003"
      ],
      "extensions": [
        "term-045",
        "modular-design"
      ]
    }
  }
};
