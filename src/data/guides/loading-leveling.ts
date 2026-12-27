export default {
  "id": "loading-leveling",
  "title": "山積み・山崩し（負荷計画）",
  "href": "/guides/engineer/loading-leveling",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": [],
  "registeredOn": "2026-12-27",
  "number": 185,
  "summary": "山積み・山崩し（負荷計画）は、期間ごとの作業負荷を棒グラフ状に積み上げて保有能力と比較し（山積み）、能力を超えた負荷を前後の期間や他工程へ平準化する（山崩し）手法です。",
  "unified_group": "生産計画・工程管理（MRP/TOC）",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Loading and Leveling"
    ]
  },
  "related": [
    {
      "id": "crp",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-049",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "gantt-chart",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "山積みで「いつ・どの工程がどれだけパンクするか」を可視化し、感覚的な残業頼みの運用から脱却する。",
      "山崩しには負荷側を動かす方法（前倒し生産・納期調整・外注）と、能力側を動かす方法（応援・残業・設備追加）の2通りがある。",
      "負荷の波を平準化することで、仕掛在庫の滞留や納期遅れ、品質トラブルの発生を同時に抑えられる。"
    ],
    "dialogue": {
      "kyu": "月末だけ注文が集中して現場がパンクしてるけど、気合と残業で乗り切るしかないのかキュ？",
      "ai": "まずは山積みで能力とのギャップを見える化して、山崩しで手を打つピヨ！前倒し生産や応援配置、外注活用を組み合わせて負荷をならせば、無理な残業や品質ミスを防げるピヨ。"
    },
    "birdEyeTakeaway": "山積みで負荷と能力の差を可視化し、山崩しで負荷移動と能力調整を組み合わせて現場の過負荷とムダを解消する。",
    "certifications": [
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "工程管理における「山積み・山崩し」の進め方として、最も適切なものはどれか？",
    "choices": [
      "期間ごとの負荷を積み上げて保有能力との差を可視化し、前倒しや応援配置などで過負荷を平準化する",
      "現場の負荷を一切集計せず、納期が迫った注文から先着順で無計画に着手する",
      "能力を超える負荷が出た場合は、すべての注文の納期を事後連絡で一律延期する"
    ],
    "explanation": "山積みで能力と負荷のギャップを把握し、負荷移動や能力調整による山崩しで実行可能な日程へ整えます。",
    "answerIndex": 0
  }
};
