export default {
  "id": "term-060",
  "title": "EDI",
  "category": "data",
  "summary": "EDIを、企業間データ連携、受発注効率化、SCM可視化の観点から整理します。",
  "domainId": "logistics",
  "registeredOn": null,
  "href": "/guides/engineer/edi",
  "index": {
    "field": "data",
    "theme": "systems",
    "secondary": [],
    "themeTags": [
      "digital",
      "logistics"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "電子データ交換",
      "Electronic Data Interchange"
    ]
  },
  "related": [
    {
      "id": "term-036",
      "role": "companion",
      "reason": "事業者をまたぐ物流を組むには、荷物に添える情報の交換形式もそろえる必要があります。"
    },
    {
      "id": "term-038",
      "role": "companion",
      "reason": "受発注データとロット記録を結べると、企業間でも流れをたどれます。"
    },
    {
      "id": "term-085",
      "role": "companion",
      "reason": "仕入先の環境情報を受け取るとき、項目の定義と交換形式をそろえる視点が役立ちます。"
    },
    {
      "id": "term-020",
      "role": "companion",
      "reason": "受発注データの交換をそろえると、供給網で在庫や需要の情報を渡しやすくなります。"
    }
  ],
  "quiz": {
    "question": "EDIを始める二社が先にすり合わせるものは？",
    "choices": [
      "取引データの項目・コード・交換方法",
      "双方のロゴの色",
      "請求書の紙の厚み"
    ],
    "answerIndex": 0,
    "explanation": "共通の項目やコードが合っていないと、電子交換しても正しく処理できません。"
  }
};
