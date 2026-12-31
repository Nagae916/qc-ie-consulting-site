export default {
  "id": "term-040",
  "title": "内部監査",
  "category": "quality",
  "summary": "内部監査を、QMSの実効性確認、改善提案、品質不正防止、ガバナンスの観点から整理します。",
  "domainId": "design-qa",
  "secondaryDomains": ["management"],
  "registeredOn": null,
  "href": "/guides/engineer/internal-audit",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "qms",
      "risk"
    ],
    "processTags": [
      "plan",
      "design",
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "内部監査"
    ]
  },
  "related": [
    {
      "id": "term-015",
      "role": "companion",
      "reason": "監査で指摘された事実を、原因対策と効果確認へつなげられます。"
    },
    {
      "id": "term-044",
      "role": "companion",
      "reason": "監査で拾った不適合と、他の工程にも起こり得る問題を分けて扱えます。"
    },
    {
      "id": "term-037",
      "role": "companion",
      "reason": "監査の記録を使って、改めたQMSが現場で働いているか確かめられます。"
    },
    {
      "id": "term-096",
      "role": "companion",
      "reason": "監査で原データや修正履歴を点検し、不正を防ぐ仕組みが働いているか確かめられます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "内部監査って、チェックリストの項目を全部『○』にして不適合ゼロで終わるのが理想キュ？",
      "ai": "不適合をゼロにすることがゴールではないピヨ。手順通りに動いているかだけでなく、その仕組みが本当に品質向上やリスク低減に効いているかを客観的に確かめ、改善のきっかけを見つける場が内部監査ピヨ。"
    },
    "birdEyeTakeaway": "内部監査は自社の品質・業務システムが規格要求と自社ルールに適合し、かつ有効に機能しているかを独立した立場から検証して改善へつなげる自己点検プロセス。",
    "practicalPoints": [
      "過去の不具合・クレーム・工程変更が多い領域に重点配分する『リスクベース監査』で実効性を高める。",
      "帳票の記載漏れ探しに終始せず、現場観察と担当者インタビューで運用の実態と有効性を確認する。",
      "検出した不適合は対症療法で閉じず、根本原因の是正処置と水平展開の有効性までフォローアップする。"
    ]
  },
  "quiz": {
    "question": "内部監査で手順と実務が食い違っていたら、何を確認しますか。",
    "choices": [
      "作業者の印象だけで合否を決める",
      "監査基準と記録・観察結果を照合し、事実として示す",
      "手順書が存在するだけで適合とする"
    ],
    "answerIndex": 1,
    "explanation": "監査は文書の有無だけでなく、基準に照らした客観的な証拠を見ます。"
  }
};
