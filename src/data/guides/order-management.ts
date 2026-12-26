export default {
  "id": "order-management",
  "title": "受注管理と納期回答（ATP/CTP）",
  "href": "/guides/engineer/order-management",
  "category": "quality",
  "domainId": "customer-service",
  "secondaryDomains": [
    "logistics"
  ],
  "registeredOn": "2026-12-26",
  "number": 341,
  "summary": "受注管理と納期回答（ATP/CTP）は、顧客からの注文内容・数量・希望納期を正確に受け止め、在庫枠（ATP）や生産能力（CTP）の裏付けをもとに確実な納期を迅速回答する業務プロセスです。",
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
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Order Management (ATP/CTP)"
    ]
  },
  "related": [
    {
      "id": "make-to-order",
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
      "ATP（有効在庫引当）は在庫と確定生産予定から納期を回答し、CTP（能力考慮型納期回答）は工場の空き能力と部品調達まで踏まえて回答する。",
      "営業の勘による安請け合い（無理な短納期約束）をなくすことで、工場の割り込み生産や特急手配・品質低下を根本から防げる。",
      "受注確定後の進捗異常を早期検知し、万一遅延のおそれがあれば出荷直前ではなく分かった時点で先手連絡する運用が信頼を守る。"
    ],
    "dialogue": {
      "kyu": "お客さんに急がれたから、工場に確認する前に『来週月曜に届けます！』って約束しちゃったキュ。",
      "ai": "裏付けのない安請け合いは、現場の計画を壊して他のお客さんまで巻き込む大事故のもとピヨ！在庫枠（ATP）や工場能力（CTP）に基づく納期回答ルールを整えるのが、営業と現場双方を守るコツピヨ。"
    },
    "birdEyeTakeaway": "受注管理はATP（在庫枠）とCTP（能力枠）の裏付けで納期回答を仕組み化し、顧客の信頼と現場の安定計画を両立させる。",
    "certifications": [
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "納期回答におけるATPとCTPの違いとして、最も適切なものはどれか？",
    "choices": [
      "ATPは現在庫と確定予定から回答するのに対し、CTPは工場の生産能力や資材制約まで考慮して回答する",
      "ATPは特注品専用の回答方式であり、CTPは見込生産品の完成在庫だけを見て回答する方式である",
      "ATPもCTPも工場の確認は一切不要で、営業担当者の希望日をそのまま自動回答する仕組みである"
    ],
    "explanation": "ATPは在庫・確定計画ベース、CTPは製造能力や資材供給能力まで踏み込んで納期を確約する仕組みです。",
    "answerIndex": 0
  }
};
