export default {
  "id": "moving-average-smoothing",
  "title": "移動平均法と指数平滑法",
  "href": "/guides/engineer/moving-average-smoothing",
  "category": "quality",
  "domainId": "customer-service",
  "secondaryDomains": [
    "data"
  ],
  "registeredOn": "2026-12-26",
  "number": 339,
  "summary": "移動平均法は直近の一定期間の実績を平均して次の需要を予測する手法、指数平滑法は前回の予測値と最新実績に重み（平滑化定数）を付けて逐次更新する代表的な時系列予測手法です。",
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
      "Moving Average & Exponential Smoothing"
    ]
  },
  "related": [
    {
      "id": "demand-forecasting",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "forecast-error",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "safety-stock",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "移動平均法は計算が直感的でランダムなノイズをならせるが、期間を長くすると急な需要変化への追従が遅れる。",
      "指数平滑法は新しいデータほど大きな重みを付けられ、保存するデータも少なくシステム実装しやすい。",
      "明確な上昇トレンドや季節変動がある商品には、単純モデルではなく二重指数平滑（ホルト法）やウィンターズ法へ拡張する。"
    ],
    "dialogue": {
      "kyu": "移動平均法で過去12ヶ月分を平均すれば、急なブームにもすぐ反応できるよねキュ？",
      "ai": "期間を長くしすぎると、急に売れ始めても反応がずっと遅れてしまうピヨ！直近の動きを重視したいなら、最新実績に重みを乗せる『指数平滑法』や短い期間の移動平均を使い分けるのがコツピヨ。"
    },
    "birdEyeTakeaway": "移動平均法は直近N期の平均、指数平滑法は最新実績への重みづけで予測を更新し、ノイズ除去と変化追従のバランスで調整する。",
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
    "question": "時系列予測における「指数平滑法」の特徴として、最も適切なものはどれか？",
    "choices": [
      "最新の実績値と前回の予測値に重みをつけて更新するため、新しい変化を反映しつつ少ないデータ量で計算できる",
      "過去十年分のすべての実績データへ完全に均等な重みをつけて平均する",
      "最新の実績データはノイズとみなして無視し、最も古い年の実績だけを予測値にする"
    ],
    "explanation": "指数平滑法は平滑化定数により直近データほど重みを大きくし、前回の予測値と最新実績から効率よく次期予測を更新します。",
    "answerIndex": 0
  }
};
