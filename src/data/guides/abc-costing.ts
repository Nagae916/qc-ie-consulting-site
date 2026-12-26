export default {
  "id": "abc-costing",
  "title": "活動基準原価計算（ABC）",
  "href": "/guides/engineer/abc-costing",
  "category": "production",
  "domainId": "management",
  "secondaryDomains": [
    "production"
  ],
  "registeredOn": "2026-12-26",
  "number": 277,
  "summary": "活動基準原価計算（ABC）は、膨らみやすい間接費を「段取り・検査・発注・出荷」などの活動ごとに集計し、各製品がその活動をどれだけ使ったか（コストドライバー）に応じて配賦する手法です。",
  "unified_group": "原価管理・管理会計・投資評価",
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
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Activity-Based Costing"
    ]
  },
  "related": [
    {
      "id": "direct-vs-indirect-cost",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-050",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-078",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "従来の直接作業時間ベースの単純配賦では、多品種少量品の段取りや検査の手間が過小評価され、大量品の原価が過大になりやすい。",
      "ABCにより「実は赤字だった特注・小ロット品」や「本当は儲かっていた定番品」の実態が鮮明になる。",
      "ABCで可視化した活動コストをもとにムダな活動を削減する経営手法をABM（活動基準管理）と呼ぶ。"
    ],
    "dialogue": {
      "kyu": "間接費は全部まとめて作業時間の比率で割り振れば、計算も簡単で正確なんじゃないキュ？",
      "ai": "多品種少量の現場だと、少ししか作らない特注品ほど段取りや検査の手間をたくさん使っていることが多いピヨ！ABCで活動ごとの手間（コストドライバー）を反映すると、本当の製品別採算が見えるピヨ。"
    },
    "birdEyeTakeaway": "ABCは間接費を活動ごとの発生原因（コストドライバー）で配賦し、多品種少量時代の製品別採算の歪みを正す原価計算。",
    "certifications": [
      {
        "certId": "sme-consultant"
      },
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "活動基準原価計算（ABC）を導入することで解消できる従来の原価計算の課題はどれか？",
    "choices": [
      "間接費を単純な作業時間等で一律配賦することで生じる、大量生産品と多品種少量品の原価の歪みを正せる",
      "直接材料費の単価交渉を自動的に完了させ、原材料費をゼロにできる",
      "在庫管理の重要度分類（ABC分析）と同一の手法であり、原価計算は行わない"
    ],
    "explanation": "ABC（Activity-Based Costing）は活動とコストドライバーで間接費を精緻に配賦し、製品別採算の歪みを是正します。",
    "answerIndex": 0
  }
};
