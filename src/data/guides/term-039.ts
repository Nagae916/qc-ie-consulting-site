export default {
  "id": "term-039",
  "title": "ガバナンス",
  "category": "csr",
  "summary": "ガバナンスを、組織統制、品質不正防止、リスク管理、説明責任の観点から整理します。",
  "domainId": "management",
  "registeredOn": null,
  "href": "/guides/engineer/governance",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "risk",
      "qms"
    ],
    "processTags": [
      "plan",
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
      "id": "term-043",
      "role": "companion",
      "reason": "組織の監督や承認を、重要なリスクから強める判断につなげられます。"
    },
    {
      "id": "term-096",
      "role": "companion",
      "reason": "品質不正を個人の注意に任せず、権限分離や点検で防ぐ設計が分かります。"
    },
    {
      "id": "term-097",
      "role": "companion",
      "reason": "技術者が懸念を伝えたときに、組織が調査や再判断に移れる経路を考えられます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "ガバナンスって、大企業の役員会だけが気にすればいい法律の話じゃないキュ？",
      "ai": "現場の品質や安全とも直結するピヨ。意思決定の透明性・権限と責任の明確化・相互牽制の仕組みが機能して初めて、納期圧力に負けない品質保証やコンプライアンスが守られるピヨ。"
    },
    "birdEyeTakeaway": "ガバナンスは組織の意思決定・権限配分・監督と牽制の仕組みを整え、法令遵守と品質・安全の信頼性を守りながら持続的な企業価値を高める統治の枠組み。",
    "practicalPoints": [
      "品質保証部門の独立性や出荷停止権限を明確にし、生産・営業の納期優先圧力に対して牽制が働く構造を作る。",
      "重大リスクや品質異常が現場で握りつぶされず、経営層まで速やかにエスカレーションされる通報・報告ルートを整備する。",
      "内部統制・内部監査・リスク管理を連動させ、規程が形式だけでなく現場実態として機能しているか継続点検する。"
    ]
  },
  "quiz": {
    "question": "記録改変を個人任せにせず防ぐ、ガバナンス上の対策は？",
    "choices": [
      "承認と記録の権限を分け、変更履歴を点検できるようにする",
      "記録の管理を一人の裁量だけに任せる",
      "確認を口頭だけに切り替える"
    ],
    "answerIndex": 0,
    "explanation": "権限、監督、報告のしくみがあると、組織として誤りや不正を抑えられます。"
  }
};
