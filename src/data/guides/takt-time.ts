export default {
  "id": "takt-time",
  "title": "タクトタイムとサイクルタイム",
  "href": "/guides/engineer/takt-time",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": [],
  "registeredOn": "2026-12-22",
  "number": 168,
  "summary": "タクトタイムとサイクルタイムは、生産ラインのペース管理に使う2つの時間指標であり、タクトタイムは顧客需要から決まる「目標ピッチ」、サイクルタイムは工程能力から決まる「実績ピッチ」です。",
  "unified_group": "作業管理・IE・レイアウト",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning"
    ],
    "processTags": [
      "ship"
    ],
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Takt Time vs Cycle Time"
    ]
  },
  "related": [
    {
      "id": "line-production",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "line-balancing",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-049",
      "role": "next",
      "reason": "発展"
    }
  ],
  "body": {
    "practicalPoints": [
      "タクトタイム＝稼働可能時間÷必要生産数（市場の要求スピード）。",
      "サイクルタイム＝ボトルネック工程の作業時間など、現場で実際に1個でき上がる間隔。",
      "サイクルタイムがタクトタイム以下であれば需要に追いつき、上回ると納期遅れや残業が生じる。"
    ],
    "dialogue": {
      "kyu": "タクトタイムとサイクルタイムって、言い方が違うだけで同じ意味じゃないのかキュ？",
      "ai": "似ているけど出どころが真逆だピヨ！タクトタイムは『お客さんの注文ペース（目標）』、サイクルタイムは『今の現場のスピード（実績）』。実績を目標以下に収めるのが改善の狙いピヨ。"
    },
    "birdEyeTakeaway": "タクトタイム（顧客需要の目標）とサイクルタイム（現場の実力）を分けて比べ、実績を目標以内に収める。",
    "certifications": [
      {
        "certId": "biz-career-production"
      },
      {
        "certId": "sme-consultant"
      }
    ]
  },
  "quiz": {
    "question": "タクトタイムとサイクルタイムの関係として、最も適切な説明はどれか？",
    "choices": [
      "タクトタイムは需要から決まる目標の生産間隔であり、サイクルタイムは現場の実績の生産間隔である",
      "サイクルタイムは顧客の注文数から計算し、タクトタイムは設備の最高速度から計算する",
      "サイクルタイムがタクトタイムより長いほど、生産ラインに余裕があり納期遅れが起きない"
    ],
    "explanation": "タクトタイムは需要起点の目標、サイクルタイムは工程起点の実績であり、CTをTT以下に保つのが基本です。",
    "answerIndex": 0
  }
};
