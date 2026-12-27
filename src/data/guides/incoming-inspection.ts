export default {
  "id": "incoming-inspection",
  "title": "受入検査",
  "href": "/guides/qc/incoming-inspection",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [
    "production"
  ],
  "registeredOn": "2026-12-27",
  "number": 136,
  "summary": "受入検査は、外部のサプライヤーから納入された原材料・部品・外注品が仕様や品質基準を満たしているかを自社工程へ投入する前に確認する検査です。",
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
      "Incoming Inspection"
    ]
  },
  "related": [
    {
      "id": "sampling-inspection",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "in-process-inspection",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "final-inspection",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "不適合部品を自社ラインへ持ち込まない「水際対策」として、後工程での手戻りやライン停止を防ぐ。",
      "検査成績書（ミルシート等）の確認による無試験検査・抜取検査・全数検査を、部品の重要度とサプライヤー実績に応じて使い分ける。",
      "不合格ロットが出た際は返品や選別だけでなく、供給者へ原因究明と是正処置をフィードバックして再発防止につなげる。"
    ],
    "dialogue": {
      "kyu": "取引先が出荷前に検査しているはずなのに、わざわざ自社でも受入検査をする必要があるのかキュ？",
      "ai": "不良部品が自社ラインに入ると損失が一気に膨らむから、入口で止めるのが合理的ピヨ。ただし全部を毎回調べるのではなく、サプライヤーの品質実績に応じて抜取検査や成績書確認へ切り替えて効率化を図るピヨ。"
    },
    "birdEyeTakeaway": "受入検査は外部からの不適合流入を入口で防ぎつつ、サプライヤーの品質水準に応じて検査負荷を最適化する品質保証の関所。",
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
    "question": "受入検査の運用方法として、品質保証とコスト効率の両面から最も適切なものはどれか？",
    "choices": [
      "部品の重要度や取引先の品質実績に応じ、抜取検査や検査成績書の確認を使い分けて運用する",
      "すべての納入品について例外なく全数破壊検査を実施し、検査コストは度外視する",
      "不適合品が見つかった場合は自社で黙って廃棄し、取引先には連絡せず再発注する"
    ],
    "explanation": "重要度と供給者の実績に応じた検査方式の選定と、不適合発生時の取引先へのフィードバックが受入検査の基本です。",
    "answerIndex": 0
  }
};
