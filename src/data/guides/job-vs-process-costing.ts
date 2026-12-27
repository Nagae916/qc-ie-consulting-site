export default {
  "id": "job-vs-process-costing",
  "title": "個別原価計算と総合原価計算",
  "href": "/guides/engineer/job-vs-process-costing",
  "category": "production",
  "domainId": "management",
  "secondaryDomains": [
    "production"
  ],
  "registeredOn": "2026-12-26",
  "number": 276,
  "summary": "個別原価計算は受注生産品ごとに製造指図書を発行して原価を集計する方式、総合原価計算は大量見込生産品の一定期間の総原価を完成品と仕掛品へ配分して単価を求める方式です。",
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
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Job-Order vs Process Costing"
    ]
  },
  "related": [
    {
      "id": "term-078",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "make-to-order",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "make-to-stock",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "direct-vs-indirect-cost",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "造船・特注機械・建設・システム開発など1品ごとに仕様が違う生産は個別原価計算が適する。",
      "食品・化学・ネジ・自動車部品など同種製品を連続大量生産する工場は総合原価計算が適する。",
      "総合原価計算では月末仕掛品の完成度（進捗度）を見積もり、加工費を完成品換算量で按分する点がポイントになる。"
    ],
    "dialogue": {
      "kyu": "特注の産業機械を作る工場と、同じネジを毎日10万本つくる工場は同じ原価の計算方法なのかキュ？",
      "ai": "生産形態に合わせて使い分けるピヨ！1台ずつ仕様が違う特注機械は注文書ごとに集計する『個別原価計算』、同じネジを大量生産する工場は期間合計を個数で割る『総合原価計算』ピヨ。"
    },
    "birdEyeTakeaway": "特注・受注生産は「個別原価計算」、同種大量生産は「総合原価計算」と、工場の生産形態に合わせて原価集計方式を選ぶ。",
    "certifications": [
      {
        "certId": "biz-career-production"
      },
      {
        "certId": "bookkeeping"
      }
    ]
  },
  "quiz": {
    "question": "「個別原価計算」と「総合原価計算」の使い分けとして、最も適切なものはどれか？",
    "choices": [
      "仕様が異なる受注生産品には個別原価計算、同種製品を連続大量生産する工程には総合原価計算を用いる",
      "利益が出ている製品には個別原価計算、赤字の製品には総合原価計算を用いる",
      "材料費の計算には個別原価計算、人件費の計算には必ず総合原価計算を用いる"
    ],
    "explanation": "個別原価計算は製造指図書単位の個別集計（受注生産向け）、総合原価計算は期間集計の平均計算（連続大量生産向け）です。",
    "answerIndex": 0
  }
};
