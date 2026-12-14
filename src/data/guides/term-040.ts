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
