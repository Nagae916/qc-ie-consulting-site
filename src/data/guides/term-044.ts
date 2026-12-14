export default {
  "id": "term-044",
  "title": "是正処置・予防処置",
  "category": "quality",
  "summary": "CAPAを、真因分析、再発防止、予防的改善、QMSの実効性の観点から整理します。",
  "domainId": "design-qa",
  "secondaryDomains": ["production"],
  "registeredOn": null,
  "href": "/guides/engineer/capa#capa-review",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "qms",
      "risk"
    ],
    "processTags": [
      "design",
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-015",
      "role": "companion",
      "reason": "起きた不適合への再発防止と、まだ起きていない原因への予防を見分けられます。"
    },
    {
      "id": "term-040",
      "role": "companion",
      "reason": "監査で拾った不適合と、他の工程にも起こり得る問題を分けて扱えます。"
    },
    {
      "id": "term-037",
      "role": "companion",
      "reason": "原因分析、横展開、効果確認を品質管理の全体に組み込む見方が分かります。"
    }
  ],
  "quiz": {
    "question": "まだ不適合が起きていない別ラインへ、同種の不適合を避ける対策を先に入れます。扱いは？",
    "choices": [
      "発生済み品を選別する修正",
      "何も変更しない対処",
      "潜在的な原因を取り除く予防の考え方"
    ],
    "answerIndex": 2,
    "explanation": "発生済みの原因への是正と、潜在的な原因への予防では、対処する時点が違います。"
  }
};
