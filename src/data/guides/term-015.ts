export default {
  "id": "term-015",
  "title": "是正処置",
  "category": "quality",
  "summary": "CAPAを、真因分析、再発防止、予防的改善、QMSの実効性の観点から整理します。",
  "domainId": "design-qa",
  "secondaryDomains": ["production"],
  "registeredOn": null,
  "href": "/guides/engineer/capa",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "qms",
      "risk"
    ],
    "processTags": [
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-044",
      "role": "companion",
      "reason": "起きた不適合への再発防止と、まだ起きていない原因への予防を見分けられます。"
    },
    {
      "id": "term-040",
      "role": "companion",
      "reason": "監査で指摘された事実を、原因対策と効果確認へつなげられます。"
    },
    {
      "id": "term-037",
      "role": "companion",
      "reason": "個別の対策を積み重ねるだけで解消しない場合、品質管理のしくみを見直せます。"
    },
    {
      "id": "term-052",
      "role": "companion",
      "reason": "不適合の重点を図で絞ると、原因の対策と効果確認へ進めます。"
    }
  ],
  "quiz": {
    "question": "流出した不適合品の回収に加え、是正処置として必要なのは何ですか。",
    "choices": [
      "発生原因を除き、再発していないか確認する",
      "不適合品の数だけ記録する",
      "正常品の検査をすべて省く"
    ],
    "answerIndex": 0,
    "explanation": "その場の処置だけでなく、再発を防ぐため原因への対策と効果確認が必要です。"
  }
};
