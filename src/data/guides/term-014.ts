export default {
  "id": "term-014",
  "title": "保守点検",
  "category": "quality",
  "summary": "保守点検は、生産設備やインフラの劣化・異常を早期に発見し、突発故障や品質不良・安全事故を未然に防ぐために行う日常点検・定期点検・整備活動の総称です。",
  "domainId": "production",
  "registeredOn": null,
  "href": "/guides/engineer/maintenance-inspection",
  "index": {
    "field": "quality",
    "theme": "reliability",
    "secondary": [
      "production"
    ],
    "themeTags": [
      "planning",
      "risk"
    ],
    "processTags": [
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "入門",
    "aliases": [
      "Maintenance & Inspection"
    ]
  },
  "related": [
    {
      "id": "term-009",
      "role": "companion",
      "reason": "点検で観察する場所を、設備が機能を失いやすいところから決められます。"
    },
    {
      "id": "term-045",
      "role": "companion",
      "reason": "点検箇所と異常時の対応を手順にすると、担当者間の判断差を抑えられます。"
    },
    {
      "id": "term-046",
      "role": "companion",
      "reason": "点検結果が変わったとき、部品の切替時期などの記録と照合できます。"
    }
  ],
  "quiz": {
    "question": "工場設備の保守点検を効率的かつ効果的に運用する考え方として、最も適切なものはどれか？",
    "choices": [
      "設備の重要度と故障影響に応じて日常点検と定期点検の役割や周期を設計し、記録を改善へ活かす",
      "すべての設備を故障するまで一切点検せず、止まってから緊急修理で対応する",
      "点検記録は実施した事実だけ残し、異常の傾向や部品交換の履歴は保管しない"
    ],
    "explanation": "重要度に応じた点検方式の使い分けと、点検・故障データの蓄積による継続的な見直しが保守点検の要です。",
    "answerIndex": 0
  },
  "secondaryDomains": [
    "design-qa"
  ],
  "body": {
    "practicalPoints": [
      "運転員が清掃・給油・増し締め・五感チェックを行う「日常点検」と、保全部門が基準に基づき分解・計測する「定期点検」を役割分担する。",
      "すべての設備を一律に過剰点検するのではなく、故障時の安全・品質・生産停止影響が大きい重要設備から点検周期と手法（時間基準・状態基準）を最適化する。",
      "点検記録と故障履歴を紐づけて蓄積することで、点検項目の見直しや再発防止、設備更新判断の根拠になる。"
    ],
    "dialogue": {
      "kyu": "機械が壊れてから修理すればいいのに、わざわざ止めてまで保守点検する必要があるのかキュ？",
      "ai": "壊れてからの突発停止は、ライン全体の長時間停止や不良品の大量発生につながって損失が何倍にも膨らむピヨ。小さな異音や摩耗を点検で早めに拾うほうが、結局コストも安全も守れるピヨ。"
    },
    "birdEyeTakeaway": "保守点検は日常点検と定期点検を設備重要度に応じて設計し、突発故障と品質・安全リスクを未然に防ぐ基盤。",
    "certifications": [
      {
        "certId": "biz-career-production"
      },
      {
        "certId": "pe-ie"
      }
    ],
    "skillTree": [
      {
        "id": "standard-work-sheet",
        "role": "prerequisite"
      },
      {
        "id": "term-007",
        "role": "companion"
      },
      {
        "id": "jidoka",
        "role": "companion"
      },
      {
        "id": "safety-risk-assessment",
        "role": "next"
      }
    ]
  }
};
