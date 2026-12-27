export default {
  "id": "kpi-tree",
  "title": "KPIツリー（ロジックツリー）",
  "href": "/guides/engineer/kpi-tree",
  "category": "production",
  "domainId": "management",
  "secondaryDomains": [],
  "registeredOn": "2026-12-27",
  "number": 290,
  "summary": "KPIツリーは、最終ゴールであるKGI（重要目標達成指標）を四則演算や因果関係によって下位のKPIへ段階的に因数分解し、現場の具体的な改善アクションと経営成果のつながりを構造化した図です。",
  "unified_group": "経営戦略・KPI・財務",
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
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "KPI Tree"
    ]
  },
  "related": [
    {
      "id": "term-065",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-064",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-066",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "たとえば「売上高＝顧客数×購入頻度×客単価」や「設備総合効率＝時間稼働率×性能稼働率×良品率」のように、MECE（漏れなくダブりなく）に分解するとボトルネックが特定しやすい。",
      "現場が直接コントロールできる先行指標まで落とし込むことで、「自分たちの改善がどう経営数字に効くか」が明確になる。",
      "ツリーの枝を増やしすぎると管理倒れになるため、影響度（感度）と改善余地が大きい重点ドライバーに絞って運用する。"
    ],
    "dialogue": {
      "kyu": "会議で『利益を上げろ』と言われても、現場の何を変えればいいかピンとこないキュ……。",
      "ai": "そんなときこそKPIツリーで因数分解するピヨ！最終目標を掛け算や足し算で現場の稼働率・歩留まり・段取時間まで分解すれば、今すぐ手を打つべき最重要レバーが一目で見えるピヨ。"
    },
    "birdEyeTakeaway": "KPIツリーは経営目標（KGI）を現場が動かせる先行指標へ構造分解し、最も効き目の大きい改善レバーを特定するための設計図。",
    "certifications": [
      {
        "certId": "sme-consultant"
      },
      {
        "certId": "data-science"
      }
    ]
  },
  "quiz": {
    "question": "実務で機能するKPIツリーを設計する際のポイントとして、最も適切なものはどれか？",
    "choices": [
      "最終目標を漏れなくダブりなく因数分解し、現場が直接コントロールできる重点指標まで落とし込む",
      "因果関係は確認せず、各部署がすでに集めているデータを思いつくまま羅列する",
      "すべての指標を均等に追うため、ツリー末端の指標数を百項目以上に増やして管理する"
    ],
    "explanation": "KGIをMECEに構造分解し、現場が動かせて成果への寄与が大きい重点ドライバーへ絞ることがKPIツリー運用の要です。",
    "answerIndex": 0
  }
};
