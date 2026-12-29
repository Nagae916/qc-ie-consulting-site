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
  "supplement": {
    "dialogue": {
      "kyu": "注文書をPDFにしてメールで送っていれば、それもEDIと同じことになるキュ？",
      "ai": "PDFメールは受け手がシステムへ手入力し直す必要があるピヨ。企業間で受発注や出荷・請求データを標準フォーマットのままシステム自動連携し、転記ミスとリードタイムをなくすのがEDIピヨ。"
    },
    "birdEyeTakeaway": "EDI（電子データ交換）は企業間の商取引データを標準規約でシステム間自動送受信し、受発注の省力化・正確性向上・サプライチェーンの即時連携を支える基盤。",
    "practicalPoints": [
      "受発注だけでなく、事前出荷案内（ASN）・検収・請求まで一連の業務データをつなげて二重入力をなくす。",
      "商品コード（JANなど）や取引先コードのマスタ整合を保ち、受信エラーや例外手作業の発生を抑える。",
      "旧来の電話回線型からインターネットEDI・Web-EDIへ移行する際は、セキュリティと障害時の代替手順を確認する。"
    ]
  },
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
