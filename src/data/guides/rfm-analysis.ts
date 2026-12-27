export default {
  "id": "rfm-analysis",
  "title": "RFM分析",
  "href": "/guides/engineer/rfm-analysis",
  "category": "quality",
  "domainId": "customer-service",
  "secondaryDomains": [],
  "registeredOn": "2026-12-27",
  "number": 348,
  "summary": "RFM分析は、顧客を「最新購入日（Recency）」「購入頻度（Frequency）」「累計購入金額（Monetary）」の3指標でスコア化・層別し、優良顧客や離反予備軍に応じた施策を打ち分ける顧客分析手法です。",
  "unified_group": "営業・CRM・顧客KPI",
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
      "RFM Analysis"
    ]
  },
  "related": [
    {
      "id": "term-027",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "一般に3指標の中でも最新購入日（R）が直近の反応率や継続意向に最も強く影響するケースが多い。",
      "優良顧客（高R・高F・高M）にはロイヤルティ施策、休眠しかけ（低R・高F）には再来店・フォロー施策というようにアプローチを変える。",
      "高額だが数年に一度しか買わない耐久消費財などでは購入頻度（F）が機能しにくいため、商材の購買サイクルに合わせて重みづけを調整する。"
    ],
    "dialogue": {
      "kyu": "累計購入金額が高いお客さんだけ特別扱いすればいいのに、どうして購入日や頻度まで見るのかキュ？",
      "ai": "昔たくさん買ってくれたお客さんでも、最近まったく来ていなければ離反寸前かもしれないピヨ。金額だけでなく『最近買ったか（R）』『何度も来ているか（F）』の3軸で見ることで、今打つべき一手がわかるピヨ。"
    },
    "birdEyeTakeaway": "RFM分析は購買履歴を最新性・頻度・金額の3軸で層別し、限られたマーケティング資源を反応率の高い顧客層へ集中させる手法。",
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
    "question": "RFM分析で用いる3つの評価軸の組み合わせとして、正しいものはどれか？",
    "choices": [
      "最新購入日・購入頻度・購入金額",
      "顧客の年齢・居住地域・職業",
      "商品の製造原価・在庫数量・出荷リードタイム"
    ],
    "explanation": "RFMは Recency（最新購入日）、Frequency（購入頻度）、Monetary（購入金額）の頭文字をとった顧客層別手法です。",
    "answerIndex": 0
  }
};
