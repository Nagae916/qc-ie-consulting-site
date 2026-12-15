export default {
  "id": "service-characteristics",
  "title": "サービスの4つの特性（IHIP）",
  "href": "/guides/engineer/service-characteristics",
  "category": "quality",
  "domainId": "customer-service",
  "secondaryDomains": [
    "design-qa"
  ],
  "registeredOn": "2026-12-15",
  "number": 351,
  "summary": "形のあるモノ（製品）とは異なる、サービス特有の「無形性・異質性・同時性・消滅性」という4つの性質と、それを踏まえたサービス品質の考え方です。",
  "unified_group": "サービス品質・クレーム・保守サポート",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "service"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "IHIP",
      "サービスの4特性",
      "Intangibility / Heterogeneity / Inseparability / Perishability"
    ]
  },
  "related": [
    {
      "id": "term-001",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "kano-model",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-026",
      "role": "next",
      "reason": "応用・統合"
    },
    {
      "id": "customer-value",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "サービスの4つの特性（IHIP）",
    "english": "Intangibility / Heterogeneity / Inseparability / Perishability",
    "formalDefinition": "経営工学やサービスマネジメントでは、サービスが持つ本質的な4つの特性を頭文字からIHIPと呼びます。\n・無形性（Intangibility）：形がなく、購入前に触ったり試したりしにくい性質\n・異質性（Heterogeneity）：提供する人や日時・顧客によって品質がばらつきやすい性質\n・同時性（Inseparability）：生産（提供）と消費が同時に起き、提供前に出荷検査ができない性質\n・消滅性（Perishability）：在庫として貯めておけず、売れ残った座席や空き時間はその場で消えてしまう性質\nまた、サービス品質は「顧客の事前期待」と「実際に受けた体験（知覚品質）」のギャップで決まります（SERVQUALの5次元：信頼性・応答性・確実性・共感性・有形性）。",
    "plainSummary": "形のあるモノ（製品）とは異なる、サービス特有の「無形性・異質性・同時性・消滅性」という4つの性質と、それを踏まえたサービス品質の考え方です。",
    "certifications": [],
    "diagram": {
      "kind": "illustration",
      "asset": "service-characteristics-concept",
      "lead": "サービスの4つの特性（IHIP）",
      "alt": "I：無形性（形がない → 事前評価が難しい）、H：異質性（ばらつく → 人・状況で品質がぶれる）、I：同時性（生産＝消費 → 事前検査ができない）、P：消滅性（在庫不可 → 繁忙・閑散の波に弱い）。⇒ これら4つの壁を乗り越える仕組みづくりが「サービス品質」の設計"
    },
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "顧客要求",
            "termId": "term-001"
          },
          {
            "label": "顧客満足（CS）",
            "termId": "customer-satisfaction"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "サービスの4つの特性（IHIP）",
            "termId": "service-characteristics"
          },
          {
            "label": "品質二元論",
            "termId": "kano-model"
          },
          {
            "label": "感性品質",
            "termId": "kansei-quality"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "サービス率",
            "termId": "term-026"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "顧客価値（価値＝便益−コスト）",
            "termId": "customer-value"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：工場の「出荷前検査」のやり方を、そのままサービス業に持ち込めないのはなぜ？",
        "cueQuestion": "工場なら出荷前に検査して不良品を止められるんだから、サービス業でも提供前にチェックすれば完璧だキュ！どうしてサービス品質は管理が難しいキュ？",
        "questionFigure": {
          "asset": "service-characteristics-1-kyu",
          "alt": "製造業：[作る] → [出荷検査で止める] → [顧客へ届く]",
          "caption": "モノは事前に不良を止められる"
        },
        "aiAnswer": "サービスは「同時性（提供＝消費）」と「異質性（人によるばらつき）」があるから、後から検査してやり直すことができないピヨ！接客や調理・保守対応はその瞬間に顧客へ届いてしまうから、工場のように完成品を検査して弾くことができないピヨ。だからこそ、提供前の標準化・教育と、起きてしまった瞬間の「サービスリカバリー（一次対応）」が品質の命になるピヨ！",
        "answerFigure": {
          "asset": "service-characteristics-1-ai",
          "alt": "サービス業：[提供 ＝ 消費（同時発生）] ⇒ 事前標準化 ＋ 現場の即応（リカバリー）が鍵",
          "caption": "提供の瞬間に品質が決まる"
        },
        "points": [
          "サービスは生産と消費が同時に起きる（同時性）ため、製造業のような事後の出荷検査だけでは品質を守れない",
          "応対マニュアルの標準化やスタッフ教育で異質性（ばらつき）を抑えつつ、トラブル時の迅速なリカバリー体制を整えることが重要"
        ]
      },
      {
        "perspective": "視点2：「在庫できない（消滅性）」と「形がない（無形性）」は、現場の工夫でどう乗り越えるの？",
        "cueQuestion": "空いたホテルの部屋やレストランの席は翌日に持ち越せないし、目にも見えないなら、もう運任せにするしかないキュ？",
        "questionFigure": {
          "asset": "service-characteristics-2-kyu",
          "alt": "閑散期：空き席がそのまま消滅 ／ 繁忙期：行列で機会損失",
          "caption": "在庫で調整できないジレンマ"
        },
        "aiAnswer": "そこで効くのが「需要と供給の平準化」と「無形価値の見える化」だピヨ！消滅性には予約制やダイナミックプライシング（時間帯・季節ごとの価格調整）、多能工化によるシフト調整で波をならすピヨ。無形性には、メニュー写真や口コミ・保証制度・SLA（サービス品質保証）で「目に見える安心の証拠」を示すのが効果的だピヨ！",
        "answerFigure": {
          "asset": "service-characteristics-2-ai",
          "alt": "消滅性対策：予約・価格調整・シフト平準化 ／ 無形性対策：写真・SLA・保証で見える化",
          "caption": "4特性ごとに対応する打ち手がある"
        },
        "points": [
          "消滅性（在庫不可）には、予約制・価格変動・シフトの柔軟化などで需要と供給の波を平準化するアプローチが有効",
          "無形性（事前確認しにくい）には、実績・評価・SLA・空間や身だしなみ（有形性）で安心感を可視化することが信頼につながる"
        ]
      }
    ],
    "practice": [
      "無形性の克服（品質の可視化とSLA設定）：保守サポートやBtoBサービスでは、==応答時間や復旧目標をSLA（サービスレベル合意）として数値化==し、顧客の期待値を事前に揃える。",
      "異質性の克服（標準化とチェックリスト・教育）：接客・施工・コールセンター業務のばらつきを減らすため、==属人的なコツを標準作業やスクリプトへ落とし込み、OJTで定着させる==。",
      "同時性の克服（現場権限委譲とサービスリカバリー）：顧客の目の前で起きるトラブルに即応できるよう、==現場スタッフに一定範囲の判断権限を与え==、不満を信頼回復へ転じる仕組みを作る。",
      "消滅性の克服（需要平準化とキャパシティ管理）：予約システム・オフピーク割引・多能工による応援体制を組み合わせ、==繁忙期の品質低下と閑散期の遊休ロスを同時に抑える==。"
    ],
    "quizzes": [
      {
        "question": "サービスの4つの特性（IHIP）のうち、「生産（提供）と消費が同時に発生するため、提供前の出荷検査で不良を完全に防ぐことが難しい」という性質はどれか。",
        "choices": [
          "同時性（不可分性）",
          "消滅性",
          "無形性"
        ],
        "answerIndex": 0,
        "explanation": "サービスは提供されるその瞬間に顧客が体験（消費）するため、製造業のように完成品を倉庫で検査してから出荷することができません。",
        "choiceFeedback": [
          null,
          "消滅性は、サービスを在庫として保管できず、利用されなかった座席や時間がそのまま失われる性質を指します。",
          "無形性は、サービスに物理的な形がなく、購入前に実物を触ったり確認したりしにくい性質を指します。"
        ]
      },
      {
        "question": "サービスの「消滅性（在庫として貯めておけない性質）」による繁忙期の待ち時間悪化と閑散期の遊休ロスを改善する対策として、最も適切なものはどれか。",
        "choices": [
          "予約制の導入や時間帯別の価格調整、多能工化による柔軟なシフト配置で需要と供給の波を平準化する",
          "閑散期にサービスをあらかじめ大量に作り置きし、繁忙期に倉庫から取り出して提供する",
          "すべての顧客を先着順で受け入れ、待ち時間が長くなっても事前の案内や予約枠の調整を行わない"
        ],
        "answerIndex": 0,
        "explanation": "在庫で緩衝できないサービス業では、需要側（予約・価格）と供給側（シフト・多能工）の両面から波をならすことが本質的な対策になります。",
        "choiceFeedback": [
          null,
          "サービスは消滅性を持つため、モノのように作り置きして在庫保管することはできません。",
          "需要の集中を放置すると待ち時間の増大や提供品質の低下を招き、顧客満足を大きく損ないます。"
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-001",
        "customer-satisfaction"
      ],
      "extensions": [
        "kano-model",
        "kansei-quality",
        "term-026",
        "customer-value"
      ]
    }
  }
};
