export default {
  "id": "term-020",
  "title": "SCM",
  "featuredOnMap": true,
  "category": "production",
  "summary": "SCMを、情報・物・資金の流れ、需給調整、在庫配置、物流、共通KPIの観点から整理します。",
  "domainId": "logistics",
  "registeredOn": null,
  "href": "/guides/engineer/scm",
  "index": {
    "field": "production",
    "theme": "supply",
    "secondary": [],
    "themeTags": [
      "logistics",
      "risk"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "サプライチェーンマネジメント",
      "Supply Chain Management",
      "SCM",
      "ポストポーンメント",
      "Postponement"
    ]
  },
  "related": [
    {
      "id": "term-021",
      "role": "companion",
      "reason": "販売から供給までの流れを知ると、需要と能力の食い違いをどこで調整するか選べます。"
    },
    {
      "id": "term-095",
      "role": "companion",
      "reason": "供給網の制約を、営業と生産で同じ前提の計画に載せられます。"
    },
    {
      "id": "term-101",
      "role": "companion",
      "reason": "需要の振れが上流に伝わる起点を、供給網全体から探せます。"
    },
    {
      "id": "term-060",
      "role": "companion",
      "reason": "受発注データの交換をそろえると、供給網で在庫や需要の情報を渡しやすくなります。"
    }
  ],
  "quiz": {
    "question": "工場だけ効率化して後工程の在庫が膨らみました。SCMとして何を見直しますか。",
    "choices": [
      "工場の機械速度だけ",
      "出荷ラベルの字体だけ",
      "調達から顧客までの需要、在庫、供給能力のつながり"
    ],
    "answerIndex": 2,
    "explanation": "工程単独の改善ではなく、供給網全体の流れを見て判断します。"
  },
  "platform": {
    "format": "compact",
    "term": "SCM（サプライチェーンマネジメント）",
    "english": "Supply Chain Management",
    "plainSummary": "SCMを、情報・物・資金の流れ、需給調整、在庫配置、物流、共通KPIの観点から整理します。",
    "formalDefinition": "原材料の調達から製造、在庫、物流、販売、顧客への納品までを一連の供給連鎖（サプライチェーン）として捉え、部門や企業の壁を越えてモノ・情報・お金の流れを全体最適化する経営手法（Supply Chain Management）。",
    "definitionComparisons": [
      [
        "押さえる視点",
        "個社・自部門だけの「部分最適」ではなく、最終顧客への価値提供と総在庫・総リードタイムの最小化を狙う「全体最適」。"
      ]
    ],
    "certifications": [],
    "diagram": {
      "kind": "illustration",
      "asset": "scm",
      "lead": "サプライチェーンの全体最適",
      "alt": "調達 → 工場 → 物流・倉庫 → 販売 → 顧客。モノの流れと逆方向に戻る需要・POS情報の流れ"
    },
    "dialogue": [
      {
        "perspective": "視点1：現場・物流の目線",
        "cueQuestion": "SCMって、要するに「トラックや倉庫の物流を効率化すること」って意味キュ？\n物流部だけの仕事なら、設計や工場にはあまり関係ないのかキュ。",
        "aiAnswer": "物流はその一部で、SCMは調達・工場・物流・販売を1本の鎖としてつなぐ考え方ピヨ！\nたとえば工場が作りやすい大ロットで量産して稼働率を上げても、倉庫が在庫でパンクして売れ残ったら会社全体では大損ピヨ。鎖全体のバランスを見るのがSCMピヨ。",
        "points": [
          "SCMの核心は「部分最適の足し算は全体最適にならない」という点にあります。各部門のKPIが相反していないか見直すことが出発点です。"
        ]
      },
      {
        "perspective": "視点2：経営・レジリエンスの目線",
        "cueQuestion": "コストを下げるために、在庫を極限までゼロにして安い海外の1社からまとめて買うのが最強のSCMキュ？",
        "aiAnswer": "平時は安くても、災害や紛争でその1社が止まった瞬間に全工場が止まるピヨ！\n現代のSCMは「効率（コスト・在庫削減）」だけでなく、「レジリエンス（止まらない強靭さ）」との両立が経営の最重要テーマになっているピヨ。",
        "points": [
          "平時のムダを削る効率性と、有事に供給を止めない冗長性（代替調達・戦略在庫・BCP）の最適バランスを設計するのがプロのSCMです。"
        ]
      }
    ],
    "practice": [
      "需給統合（S&OP）の推進：営業の販売予測、工場の生産能力、購買の調達リードタイムを==一気通貫で同期==し、欠品と過剰在庫を同時に減らす。",
      "リードタイムと在庫配置の設計：==デカップリングポイント==（受注生産と予測生産の境目）を戦略的に定め、顧客納期と在庫コストを両立させる。",
      "サプライチェーン強靭化：重要部材の==マルチソーシング==や物流2024年問題への対応（共同配送・モーダルシフト）をサプライヤーと協働で構築する。"
    ],
    "quizzes": [
      {
        "question": "SCM（サプライチェーンマネジメント）の本質的な狙いとして、最も適切な説明はどれですか。",
        "choices": [
          "調達から製造、物流、販売までを一体で捉え、部門や企業の壁を越えて全体の納期と在庫を最適化する",
          "自社の倉庫コストだけを最小化するため、取引先や運送会社へ在庫と納期負担をすべて押しつける",
          "工場内の特定設備の稼働率だけを最大化するため、売れる見込みのない製品でも大量生産する"
        ],
        "answerIndex": 0,
        "explanation": "SCMは特定部門だけの効率化（部分最適）ではなく、調達から最終顧客までの供給連鎖全体で情報とモノの流れを同期し、全体最適を実現する経営手法です。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "生産計画",
            "termId": "term-006"
          },
          {
            "label": "在庫最適化",
            "termId": "term-024"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "SCM",
            "termId": "term-020"
          },
          {
            "label": "ブルウィップ効果",
            "termId": "term-101"
          },
          {
            "label": "需給調整",
            "termId": "term-021"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "デカップリングポイント",
            "termId": "term-022"
          },
          {
            "label": "S&OP",
            "termId": "term-095"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "レジリエンス",
            "termId": "term-086"
          },
          {
            "label": "BCP",
            "termId": "term-087"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-006",
        "term-024"
      ],
      "extensions": [
        "term-022",
        "term-095",
        "term-086",
        "term-087"
      ]
    }
  }
};
