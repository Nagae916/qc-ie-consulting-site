export default {
  "id": "work-sampling",
  "title": "ワークサンプリング（稼働分析）",
  "href": "/guides/engineer/work-sampling",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": [
    "data"
  ],
  "registeredOn": "2026-12-26",
  "number": 176,
  "summary": "ワークサンプリング（稼働分析）は、人や機械の稼働状態をランダムな時刻に多数回瞬間観測し、主体作業・付随作業・余裕・非稼働などの構成比率を統計的に推定するIE手法です。",
  "unified_group": "作業管理・IE・レイアウト",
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
      "Work Sampling"
    ]
  },
  "related": [
    {
      "id": "work-measurement",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "point-vs-interval-estimation",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "ストップウォッチで張り付いて連続観測するよりも少ない工数で、多数の作業者や複数設備の稼働実態を同時に把握できる。",
      "観測者が決まった周期で見に行くと作業ペースと同期して偏るため、乱数表などでランダムな観測時刻を設定する。",
      "必要な精度と信頼度に応じて必要観測回数（例：数百〜数千回）を事前設計することで、説得力のある改善根拠が得られる。"
    ],
    "dialogue": {
      "kyu": "10台の機械の稼働率を調べたいけど、全部に1人ずつストップウォッチで張り付くしかないキュ？",
      "ai": "そんなときはワークサンプリングピヨ！ランダムな時刻にパッと見回って『動いているか・段取り中か・止まっているか』を記録するだけで、1人でも10台分の稼働比率を統計的にバッチリ把握できるピヨ。"
    },
    "birdEyeTakeaway": "ワークサンプリングはランダム時刻の瞬間観測で人や設備の稼働比率を低負荷に推定し、手待ちや段取りロスを可視化する。",
    "certifications": [
      {
        "certId": "biz-career-production"
      },
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "ワークサンプリング（稼働分析）を正確に実施するための重要なポイントとして、最も適切なものはどれか？",
    "choices": [
      "作業サイクルとの同期による偏りを防ぐため、ランダムな時刻に瞬間観測を行い十分な観測回数を確保する",
      "毎時ちょうどなど一定の規則的タイミングで観測し、十回程度の観測で結論を確定する",
      "観測者が現場に張り付き、作業者一名の全動作を秒単位で一日中連続計測する"
    ],
    "explanation": "ワークサンプリングは無作為な時刻での瞬間観測と、統計的精度を満たす観測回数の確保が基本原則です。",
    "answerIndex": 0
  }
};
