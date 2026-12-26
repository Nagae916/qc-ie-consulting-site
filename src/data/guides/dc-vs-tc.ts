export default {
  "id": "dc-vs-tc",
  "title": "DC（在庫型）とTC（通過型）センター",
  "href": "/guides/engineer/dc-vs-tc",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": [
    "production"
  ],
  "registeredOn": "2026-12-26",
  "number": 224,
  "summary": "DC（在庫型物流センター）は商品を一定期間保管して注文に応じてピッキング・出荷する拠点、TC（通過型物流センター）は在庫を持たず入荷品を仕分けて即出荷する拠点です。",
  "unified_group": "倉庫・荷役・マテハン",
  "index": {
    "field": "production",
    "theme": "logistics",
    "secondary": [],
    "themeTags": [
      "logistics"
    ],
    "processTags": [
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Distribution Center vs Transfer Center"
    ]
  },
  "related": [
    {
      "id": "term-020",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "cross-docking",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-022",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-030",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "DCは欠品防止やまとめ仕入れによるコスト削減に強いが、保管スペースと在庫管理コストがかかる。",
      "TCは在庫コストとリードタイムを極小化でき、日配食品や多店舗向けの共同配送センターで広く使われる。",
      "実務ではDC機能とTC機能を併せ持つ複合拠点や、加工機能を加えたPC（プロセスセンター）も活用される。"
    ],
    "dialogue": {
      "kyu": "物流センターならどこも商品をたくさん保管しておく倉庫（DC）なんだよねキュ？",
      "ai": "実は在庫を持たずに『仕分けだけしてすぐ送り出す通過型（TC）』も多いピヨ！鮮度が命の食品や定番の店舗補充はTC、品揃えや欠品防止を重視する商品はDCと役割が違うピヨ。"
    },
    "birdEyeTakeaway": "DCは在庫保管による安定供給、TCは無在庫の高速仕分けによるリードタイム・在庫圧縮を担い、商品特性で使い分ける。",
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
    "question": "TC（通過型物流センター）の特徴として、最も適切なものはどれか？",
    "choices": [
      "原則として在庫を保管せず、入荷した商品を配送先別に仕分けて短時間で出荷する",
      "数年分の安全在庫を長期保管し、顧客からの特注加工を倉庫内で行う",
      "仕分け作業を一切行わず、すべてのトラックを荷主の工場へ戻す"
    ],
    "explanation": "TC（Transfer Center）は在庫を持たず、入荷品の仕分けと積み替えに特化して高速通過させる物流拠点です。",
    "answerIndex": 0
  }
};
