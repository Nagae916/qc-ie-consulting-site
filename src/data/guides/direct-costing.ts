export default {
  "id": "direct-costing",
  "title": "直接原価計算と全部原価計算",
  "href": "/guides/engineer/direct-costing",
  "category": "production",
  "domainId": "management",
  "secondaryDomains": [
    "production"
  ],
  "registeredOn": "2026-12-26",
  "number": 275,
  "summary": "直接原価計算は変動費だけを製品原価として固定費を発生期間の費用とする管理会計向きの方式、全部原価計算は変動費と固定製造間接費の両方を製品原価に含める財務会計向きの方式です。",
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
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Direct Costing vs Absorption Costing"
    ]
  },
  "related": [
    {
      "id": "variable-vs-fixed-cost",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "break-even-point",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "marginal-profit",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-078",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "全部原価計算では売れていない在庫にも固定費が資産として繰り延べられるため、在庫を増やすだけで見かけの利益が増える現象が起きる。",
      "直接原価計算は販売数量と利益が素直に連動するため、CVP分析や損益分岐点・製品別採算の経営判断に極めて適している。",
      "決算書（外部報告）は全部原価計算が原則のため、社内管理に直接原価計算を使う場合は期末に固定費調整を行う。"
    ],
    "dialogue": {
      "kyu": "製品が売れていないのに、工場でたくさん作って在庫を増やしたら利益が増えたよキュ！？",
      "ai": "それが全部原価計算の落とし穴ならぬ特徴ピヨ！在庫に固定費が乗って翌期へ先送りされるからピヨ。社内の採算判断には、売れた分と利益が素直に連動する『直接原価計算』を使うのが鉄則ピヨ。"
    },
    "birdEyeTakeaway": "直接原価計算は在庫増減に惑わされず売上と利益の関係を捉えられ、外部報告用の全部原価計算と目的別に使い分ける。",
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
    "question": "社内の短期利益計画や採算判断で「直接原価計算」が重宝される主な理由はどれか？",
    "choices": [
      "固定費を期間費用として扱うため、在庫の増減に左右されず販売数量と利益の関係を正確に把握できる",
      "製品を大量生産して倉庫に在庫を積み上げるほど、利益が大きく見えるように調整できる",
      "変動費をすべて計算から除外するため、材料費の変動を気にしなくて済む"
    ],
    "explanation": "直接原価計算は固定製造間接費を発生期間の費用とするため、在庫増による見かけの利益膨張を防ぎ経営判断に適します。",
    "answerIndex": 0
  }
};
