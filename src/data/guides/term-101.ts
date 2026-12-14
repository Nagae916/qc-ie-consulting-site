export default {
  "id": "term-101",
  "title": "ブルウィップ効果",
  "category": "production",
  "summary": "ブルウィップ効果を、サプライチェーン上流に需要変動が増幅して伝わる現象として、情報共有・平準化・在庫配置の観点から整理します。",
  "domainId": "logistics",
  "secondaryDomains": ["production"],
  "registeredOn": null,
  "href": "/guides/engineer/bullwhip-effect",
  "index": {
    "field": "production",
    "theme": "supply",
    "secondary": [],
    "themeTags": [
      "logistics",
      "methods",
      "risk"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-020",
      "role": "companion",
      "reason": "需要の振れが上流に伝わる起点を、供給網全体から探せます。"
    },
    {
      "id": "term-021",
      "role": "companion",
      "reason": "上流の発注が実需より大きく振れると、能力の見積もりが余計に難しくなります。"
    },
    {
      "id": "term-095",
      "role": "companion",
      "reason": "部門や企業がばらばらの予測を使うと、全体計画でどんな偏りが出るか分かります。"
    },
    {
      "id": "term-102",
      "role": "companion",
      "reason": "実需を補充の判断に使うと、上流へ伝わる発注の振れをどう抑えられるか考えられます。"
    }
  ],
  "quiz": {
    "question": "店頭の売れ行きより、上流の発注量の振れが大きくなる現象は？",
    "choices": [
      "工程能力の向上",
      "エネルギー原単位の改善",
      "ブルウィップ効果"
    ],
    "answerIndex": 2,
    "explanation": "段階ごとの予測やまとめ発注が重なると、上流ほど発注の変動が増えることがあります。"
  }
};
