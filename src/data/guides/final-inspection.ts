export default {
  "id": "final-inspection",
  "title": "出荷検査（最終検査）",
  "href": "/guides/qc/final-inspection",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [
    "production"
  ],
  "registeredOn": "2026-12-27",
  "number": 138,
  "summary": "出荷検査（最終検査）は、完成した製品が顧客の要求仕様や社内規格を満たしているかを顧客へ引き渡す直前に確認し、出荷可否を判定する最終関門の検査です。",
  "unified_group": "検査・計測管理",
  "index": {
    "field": "quality",
    "theme": "process",
    "secondary": [],
    "themeTags": [
      "qms",
      "methods"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Final Inspection"
    ]
  },
  "related": [
    {
      "id": "in-process-inspection",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "total-inspection",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "sampling-inspection",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "quality-assurance-system",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "顧客視点で外観・機能・性能・梱包表示などを総合的に確認し、市場への不適合品流出を防ぐ最後の砦となる。",
      "出荷検査だけに品質保証を頼ると検査負荷と手直しコストが膨らむため、上流工程での品質作り込みとセットで設計する。",
      "検査記録とロット番号を紐づけて保管することで、万一の市場クレーム時にトレーサビリティを確保できる。"
    ],
    "dialogue": {
      "kyu": "出荷検査さえ厳しくしておけば、工場の品質は完璧に守れるって考えていいキュ？",
      "ai": "出荷検査は最後の砦として不可欠だけど、検査だけでは品質は良くならないピヨ。不良を弾くコストを減らすためにも、出荷検査で見つかった傾向を設計や製造工程の改善へ戻す循環が大切ピヨ。"
    },
    "birdEyeTakeaway": "出荷検査は顧客への不適合流出を防ぐ最終関門であり、その記録をトレーサビリティと上流改善の起点として活かすことが要。",
    "certifications": [
      {
        "certId": "qc-kentei"
      },
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "出荷検査（最終検査）の位置づけと活用法として、最も適切なものはどれか？",
    "choices": [
      "出荷検査を強化すれば上流工程の品質管理は不要になるため、工程内管理を全廃する",
      "検査記録は合格判定が終われば即座に破棄し、保管スペースを節約する",
      "顧客へ渡す前の最終関門として仕様適合を確認し、記録をロット追跡や工程改善へ活かす"
    ],
    "explanation": "出荷検査は市場流出を防ぐ最後の関門であると同時に、ロット追跡や上流工程の改善に活かす情報源でもあります。",
    "answerIndex": 2
  }
};
