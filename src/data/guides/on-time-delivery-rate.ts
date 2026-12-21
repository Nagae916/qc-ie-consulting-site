export default {
  "id": "on-time-delivery-rate",
  "title": "納期遵守率",
  "href": "/guides/engineer/on-time-delivery-rate",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": [
    "logistics",
    "customer-service"
  ],
  "registeredOn": "2026-12-21",
  "number": 512,
  "summary": "納期遵守率を、顧客信頼、生産計画の精度、リードタイム管理の観点から整理します。",
  "unified_group": "生産計画・工程管理（MRP/TOC）",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning",
      "logistics"
    ],
    "processTags": [
      "ship",
      "service"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "On-Time Delivery Rate"
    ]
  },
  "related": [
    {
      "id": "term-006",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "production-capacity",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-023",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "納期遵守率",
    "english": "On-Time Delivery Rate",
    "plainSummary": "納期遵守率を、顧客信頼、生産計画の精度、リードタイム管理の観点から整理します。",
    "formalDefinition": "顧客や後工程と約束した納期どおりに製品・サービスを納入できた件数（または数量）の割合を示す指標。生産管理やサプライチェーンの信頼性を測る代表的なKPI。",
    "definitionComparisons": [
      [
        "計算の考え方",
        "約束した期日までに納入できた件数 ÷ 全体の納入件数。件数ベースと数量ベースで定義を揃えて運用する。"
      ],
      [
        "早すぎる納入の罠",
        "遅れないだけでなく「早すぎない」ことも重要。過度な早期納入は双方の在庫スペース圧迫やキャッシュフロー悪化を招く。"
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
      "lead": "約束した期日と実際の納入日を、案件ごとに比べる。",
      "asset": "on-time-delivery-rate",
      "alt": "4件のうち期日までの納入が3件、遅れが1件。件数ベースの納期遵守率は75％。"
    },
    "dialogue": [
      {
        "perspective": "視点1：現場・生産管理の目線",
        "cueQuestion": "「納期に間に合いさえすれば、1週間くらい早く届けちゃっても納期遵守率としては満点だキュ？」",
        "aiAnswer": "「早すぎる納入も相手先の在庫スペースを圧迫したり、自社の仕掛在庫を増やしたりする原因になるピヨ。\n本来は『遅れない』だけでなく『約束のタイミングにぴったり合わせる』精度が大切ピヨ。」",
        "points": [
          "納期遅れを在庫の積み増しで無理やり隠すと、キャッシュフロー悪化や保管コスト増を招きます。"
        ]
      },
      {
        "perspective": "視点2：改善・KPI運用の目線",
        "cueQuestion": "「納期遵守率が98％あるなら、現場はもうバッチリってことでいいキュ？」",
        "aiAnswer": "「残りの2％が重要顧客の大型案件だったら大問題になるピヨ。\n全体の割合だけでなく『何日遅れたか（遅延日数）』や『遅れの主因』を層別して追うのがプロの管理ピヨ。」",
        "points": [
          "納期遵守率は、リードタイム短縮や工程のボトルネック解消とセットで改善してこそ実力値が上がります。"
        ]
      }
    ],
    "practice": [
      "生産計画の精度評価：受注から出荷までの進捗を追い、==ボトルネック工程の滞留==が納期に与える影響を可視化する。",
      "サプライヤー評価：部品調達先の納入実績を定期的に集計し、==調達リスクの高い取引先==へ早期に改善を要請する。",
      "顧客満足度の維持：遅延発生時の原因を設計・調達・製造に層別し、==再発防止策の優先順位==を決める。",
      "遅延日数の層別分析：納期遵守率の割合だけでなく遅延日数の分布を確認し、==重大な遅延が起きる構造的要因==を突き止める。"
    ],
    "quizzes": [
      {
        "question": "生産管理において「納期遵守率」を改善する際の考え方として、最も適切なものはどれですか。",
        "choices": [
          "遅延原因を工程や調達先ごとに層別し、リードタイム短縮や計画精度向上で根本対策する",
          "納期遅れをゼロにするため、あらゆる製品の完成品在庫を常に無制限に積み増しておく",
          "全体の割合が高ければ、一部の重要案件で大幅な遅延が起きても対策は不要とする"
        ],
        "answerIndex": 0,
        "explanation": "在庫の過剰な積み増しはコストや品質劣化を招きます。遅延の原因を層別し、工程のボトルネック解消や計画精度の向上で無理なく納期を守れる体質をつくるのが基本です。"
      },
      {
        "question": "納期遵守率を高めるためだけに完成品在庫を過剰に積み増した場合に起きやすい問題として、最も適切なものはどれですか。",
        "choices": [
          "保管コストの増加やキャッシュフローの悪化を招く",
          "工場の生産リードタイムが自動的にゼロになる",
          "製品の品質劣化や陳腐化のリスクが完全に消える"
        ],
        "answerIndex": 0,
        "explanation": "在庫の積み増しで納期遅れを隠すと、保管スペースや運転資金を圧迫し、陳腐化リスクも高まります。"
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
            "label": "生産能力",
            "termId": "production-capacity"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "リードタイム短縮",
            "termId": "term-023"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-006"
      ],
      "extensions": [
        "production-capacity",
        "term-023"
      ]
    }
  }
};
