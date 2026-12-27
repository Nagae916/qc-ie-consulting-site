export default {
  "id": "demand-forecasting",
  "title": "需要予測（定性法・定量法）",
  "href": "/guides/qc/demand-forecasting",
  "category": "quality",
  "domainId": "customer-service",
  "secondaryDomains": [
    "data"
  ],
  "registeredOn": "2026-12-26",
  "number": 338,
  "summary": "需要予測は、将来の販売量や受注量を「定性法（専門家の知見・市場調査等）」と「定量法（時系列分析・回帰分析等）」を組み合わせて見積もり、生産・調達・在庫計画の起点とする活動です。",
  "unified_group": "マーケティング・価格・需要予測",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "plan",
      "service"
    ],
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Demand Forecasting"
    ]
  },
  "related": [
    {
      "id": "moving-average-smoothing",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "forecast-error",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-006",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "過去の延長で予測できる定番品は定量法（移動平均・指数平滑・季節調整など）、前例のない新製品や制度変更時は定性法（デルファイ法等）が有効。",
      "予測は必ず外れるため、予測精度を上げる工夫と同時に「外れたときの安全在庫・リードタイム短縮・生産柔軟性」をセットで設計する。",
      "営業・生産・物流がバラバラの数字を使わず、S&OP等で合意した単一の需要計画（ワンナンバー）へ統合することが重要。"
    ],
    "dialogue": {
      "kyu": "AIや統計を使えば、来月の需要は1個もズレずに完璧に当てられるようになるんだキュ？",
      "ai": "どれだけ高度な数式を使っても、需要予測の誤差はゼロにはならないピヨ！過去データの定量法と現場情報の定性法を組み合わせつつ、予測がブレても対応できる短いリードタイムと在庫設計を両輪で考えるピヨ。"
    },
    "birdEyeTakeaway": "需要予測は定量法と定性法を目的に応じて組み合わせ、予測誤差を前提とした在庫・リードタイム設計とワンナンバー運用で活かす。",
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
    "question": "実務における需要予測の運用姿勢として、最も適切なものはどれか？",
    "choices": [
      "過去データの定量法と市場・販促情報の定性法を併用し、予測誤差を前提に安全在庫や短リードタイム体制も整える",
      "前例のない新製品に対しても、過去データが不要な定性法は使わず単純平均だけで予測する",
      "営業部と生産部がそれぞれ異なる予測数字を持ち、すり合わせを行わずに計画を進める"
    ],
    "explanation": "定量・定性の併用と、予測誤差を織り込んだ供給側の柔軟性設計・部門間合意（ワンナンバー）が実務の要です。",
    "answerIndex": 0
  }
};
