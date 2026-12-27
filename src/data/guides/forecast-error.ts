export default {
  "id": "forecast-error",
  "title": "予測誤差指標（MAD・MAPE・RMSE）",
  "href": "/guides/engineer/forecast-error",
  "category": "quality",
  "domainId": "customer-service",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 340,
  "summary": "予測誤差指標（MAD・MAPE・RMSE）は、需要予測が実績からどれだけ外れたかを定量評価し、予測モデルの改善や安全在庫の設計へ活かすための精度指標群です。",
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
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Forecast Accuracy Metrics (MAD/MAPE/RMSE)"
    ]
  },
  "related": [
    {
      "id": "moving-average-smoothing",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "safety-stock",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-021",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "MAD（平均絶対誤差）は外れ幅の絶対値の平均で直感的に分かりやすく、安全在庫の標準偏差近似にも使われる。",
      "MAPE（平均絶対パーセント誤差）は実績に対する割合で示すため、売上の規模が異なる商品同士の精度比較に便利（実績ゼロの期には使えない）。",
      "RMSE（二乗平均平方根誤差）は大きな外れ値を二乗で重く評価するため、大外れを絶対に避けたい重要品目の管理に適する。"
    ],
    "dialogue": {
      "kyu": "先月は＋10個外れて、今月は−10個外れたから、平均誤差はゼロで予測バッチリだキュ！",
      "ai": "プラスとマイナスが打ち消し合っているだけピヨ！実際の外れ幅を測るには、絶対値や二乗で評価するMAD・MAPE・RMSEを使って、本当に精度が高いかを確かめるピヨ。"
    },
    "birdEyeTakeaway": "MAD・MAPE・RMSEはプラスマイナスの相殺を防いで予測精度を測る指標であり、規模比較や大外れ重視など目的別に使い分ける。",
    "certifications": [
      {
        "certId": "biz-career-production"
      },
      {
        "certId": "toukei-2"
      }
    ]
  },
  "quiz": {
    "question": "需要予測の精度評価で、単純な誤差の平均ではなくMAD・MAPE・RMSEなどを用いる主な理由はどれか？",
    "choices": [
      "プラス誤差とマイナス誤差が打ち消し合って見かけの誤差がゼロに近くなるのを防ぎ、実態の外れ幅を測るため",
      "予測が外れた月のデータをすべて除外して、的中した月だけを集計するため",
      "予測誤差の大きさに関係なく、常に一定の固定値が出力されるようにするため"
    ],
    "explanation": "絶対値や二乗を用いることで正負の誤差の相殺を防ぎ、予測モデルの真の精度と外れリスクを評価できます。",
    "answerIndex": 0
  }
};
