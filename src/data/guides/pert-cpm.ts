export default {
  "id": "pert-cpm",
  "title": "PERTとクリティカルパス法（CPM）",
  "href": "/guides/engineer/pert-cpm",
  "category": "production",
  "domainId": "management",
  "secondaryDomains": [
    "production"
  ],
  "registeredOn": "2026-12-27",
  "number": 286,
  "summary": "PERTとクリティカルパス法（CPM）は、作業間の前後関係をネットワーク図（アローダイアグラム）で表し、全体納期を左右する最長経路（クリティカルパス）と余裕時間を特定する日程管理手法です。",
  "unified_group": "プロジェクト管理・業務改革",
  "index": {
    "field": "production",
    "theme": "economics",
    "secondary": [],
    "themeTags": [
      "economics"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "PERT & Critical Path Method"
    ]
  },
  "related": [
    {
      "id": "wbs",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "gantt-chart",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-053",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "evm",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "クリティカルパス上の作業が1日遅れるとプロジェクト全体が1日遅れるため、最優先で監視・資源投入する。",
      "余裕時間（フロート）がある非クリティカル作業から人員や設備を融通することで、全体工期を効率よく短縮できる。",
      "PERTは不確実な作業時間を3点見積もりで扱い、CPMは工期短縮とコストのトレードオフ管理に強みがある。"
    ],
    "dialogue": {
      "kyu": "納期を縮めたいなら、とにかく全チームの作業を均等にスピードアップさせればいいんだキュ？",
      "ai": "余裕時間がある作業を急いでも、全体の納期は1日も縮まらないピヨ！クリティカルパス上の作業を見極めて、そこに人や予算を集中投下するのが日程短縮の鉄則ピヨ。"
    },
    "birdEyeTakeaway": "PERT/CPMは作業ネットワークから全体納期を支配するクリティカルパスを特定し、工期短縮の投資先を誤らないようにする手法。",
    "certifications": [
      {
        "certId": "biz-career-production"
      },
      {
        "certId": "it-passport"
      }
    ]
  },
  "quiz": {
    "question": "PERTおよびクリティカルパス法（CPM）を使ってプロジェクトの全体工期を短縮する際、最も効果的な着眼点はどれか？",
    "choices": [
      "余裕時間がゼロのクリティカルパス上の作業を特定し、そこへ資源投入や並行化を集中する",
      "余裕時間が最も大きい作業を最優先で短縮し、クリティカルパスはそのまま維持する",
      "作業間の前後関係を省略し、すべての工程を同じ日に一斉開始する"
    ],
    "explanation": "全体工期を決めているのは最長経路であるクリティカルパスであり、その上の作業を短縮しない限り全体納期は縮みません。",
    "answerIndex": 0
  }
};
