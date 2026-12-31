export default {
  "id": "term-095",
  "title": "S&OP",
  "category": "production",
  "summary": "S&OPを、販売・生産・在庫を横断して需給を整合させる経営工学上の管理手法として整理します。",
  "domainId": "management",
  "registeredOn": null,
  "href": "/guides/engineer/s-and-op",
  "index": {
    "field": "production",
    "theme": "supply",
    "secondary": [],
    "themeTags": [
      "planning",
      "logistics",
      "economics"
    ],
    "processTags": [
      "plan"
    ],
    "tier": "extended",
    "level": "応用",
    "aliases": [
      "販売・業務計画",
      "Sales and Operations Planning",
      "S&OP",
      "SOP"
    ]
  },
  "related": [
    {
      "id": "term-020",
      "role": "companion",
      "reason": "供給網の制約を、営業と生産で同じ前提の計画に載せられます。"
    },
    {
      "id": "term-021",
      "role": "companion",
      "reason": "日々の不足の調整と、部門横断で計画を合意する周期を分けて考えられます。"
    },
    {
      "id": "term-101",
      "role": "companion",
      "reason": "部門や企業がばらばらの予測を使うと、全体計画でどんな偏りが出るか分かります。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "S&OPって、営業と工場の担当者が毎週出荷数量を調整する会議のことキュ？",
      "ai": "日々の出荷調整よりもっと中長期の経営プロセスピヨ。数ヶ月〜1年以上の視野で、需要計画・供給能力・財務計画を経営層が月次で統合し、全社で『1つの数字』に合意する仕組みがS&OPピヨ。"
    },
    "birdEyeTakeaway": "S&OP（販売・事業計画）は月次サイクルで需要・供給・在庫・財務計画を部門横断で統合し、経営戦略と現場の実行計画を単一計画へ整合させる意思決定プロセス。",
    "practicalPoints": [
      "製品レビュー→需要レビュー→供給レビュー→事前調整→経営層レビューの月次5ステップを定例化する。",
      "数量ベース（台数・トン数）の計画を金額・利益・キャッシュフローへ換算し、財務予算とのギャップを議論する。",
      "前提条件とリスクシナリオを明文化し、合意した『単一の実行計画（One Number）』へ全部門の計画を揃える。"
    ]
  },
  "quiz": {
    "question": "販売見込みと生産能力が合わないとき、S&OPの会議で行うことは？",
    "choices": [
      "販売部門が単独で全納期を確定する",
      "作業者の勤怠だけを確認する",
      "販売・生産・在庫の案を共通の前提で調整する"
    ],
    "answerIndex": 2,
    "explanation": "部門別の計画を合わせ、需要・供給・経営目標の差を調整します。"
  }
};
