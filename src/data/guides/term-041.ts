export default {
  "id": "term-041",
  "title": "品質KPI",
  "category": "quality",
  "summary": "品質KPIを、不良率、再発率、CAPA、顧客苦情、QMS改善を評価する指標として整理します。",
  "domainId": "management",
  "registeredOn": null,
  "href": "/guides/engineer/quality-kpi",
  "index": {
    "field": "data",
    "theme": "metrics",
    "secondary": [
      "quality"
    ],
    "themeTags": [
      "qms",
      "economics"
    ],
    "processTags": [
      "plan",
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "品質の重要業績評価指標"
    ]
  },
  "related": [
    {
      "id": "term-064",
      "role": "companion",
      "reason": "品質の数字を、目標への進捗と改善行動を結び付ける指標として設計できます。"
    },
    {
      "id": "term-065",
      "role": "companion",
      "reason": "途中で監視する不適合率と、最終的に達成したい品質目標を分けられます。"
    },
    {
      "id": "term-066",
      "role": "companion",
      "reason": "品質の指標を顧客、業務、財務、人材と結び付けて、局所的な改善を避けられます。"
    },
    {
      "id": "term-058",
      "role": "companion",
      "reason": "製造実績から品質指標を出す際、対象と数え方をそろえる必要が分かります。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "品質KPIは多いほど細かく管理できるから、思いつく指標を全部並べればいいキュ？",
      "ai": "指標が多すぎると現場が数字の集計に追われて行動がぼやけるピヨ。市場クレームのような『結果指標』と、工程能力や監査完了率のような『先行指標』を絞って連動させるのがコツピヨ。"
    },
    "birdEyeTakeaway": "品質KPIは品質目標の達成度とプロセス健全性を定量監視する重要指標であり、結果指標と先行指標を組み合わせて次の改善アクションへ直結させる。",
    "practicalPoints": [
      "工程内不良率・市場クレーム件数などの遅行指標だけでなく、是正処置期限遵守率や工程能力指数などの先行指標も設定する。",
      "指標の計算式・データ取得元・集計周期を明文化し、部署間で解釈がブレないよう定義を統一する。",
      "KPIの悪化を責める道具にせず、異常値が出たときの原因分析と対策着手のトリガーとして定例運用する。"
    ]
  },
  "quiz": {
    "question": "不適合率を月ごとに比較するとき、先に決めることは？",
    "choices": [
      "表の背景色",
      "比較する月を結果を見てから選ぶこと",
      "分子と分母、対象の工程、集計期間"
    ],
    "answerIndex": 2,
    "explanation": "数え方をそろえてこそ、指標の変化を改善判断に使えます。"
  }
};
