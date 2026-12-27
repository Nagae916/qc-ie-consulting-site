export default {
  "id": "atp",
  "title": "有効在庫引当（ATP）",
  "href": "/guides/engineer/atp",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": [
    "production"
  ],
  "registeredOn": "2026-12-27",
  "number": 235,
  "summary": "有効在庫引当（ATP）は、現在庫と確定済みの入荷・生産予定から既存受注への引当分を差し引き、新規の注文に対して確約できる在庫数量と最短納期を即座に算出する仕組みです。",
  "unified_group": "調達・購買・SCM計画",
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
      "Available to Promise"
    ]
  },
  "related": [
    {
      "id": "term-019",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "make-to-order",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-026",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "営業担当者が「今の在庫と生産予定でいつ何個納められるか」を客観データで即答できるようになる。",
      "すでに別顧客へ約束済みの在庫を二重引き当てしてしまうトラブル（空約束）を防止できる。",
      "在庫枠だけでなく製造能力まで含めて納期回答するCTP（能力考慮型納期回答）へ発展させる企業も多い。"
    ],
    "dialogue": {
      "kyu": "倉庫に100個在庫があるなら、新しいお客さんにもそのまま100個即納できるって答えていいキュ？",
      "ai": "それは危ないピヨ！その100個のうち80個は別のお客さんへ出荷予定かもしれないピヨ。ATPで既受注分を差し引いた「本当に新規へ約束できる数」を確認して回答するのが基本ピヨ。"
    },
    "birdEyeTakeaway": "有効在庫引当（ATP）は在庫と予定生産から既受注分を除いた引当可能数を算出し、正確で迅速な納期回答を実現する。",
    "certifications": [
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "受注業務で有効在庫引当（ATP）を活用する主な効果として、最も適切なものはどれか？",
    "choices": [
      "既存受注分を除いた引当可能数量を正確に把握し、二重引当を防ぎつつ迅速に納期回答できること",
      "工場のすべての機械を停止させて、倉庫の棚卸し作業を年一回に削減できること",
      "需要予測を行わずに、過去の平均出荷量だけで原材料を自動発注できること"
    ],
    "explanation": "ATPは現在庫・入庫予定・既受注引当を差し引き計算することで、確実な納期回答と二重引当防止を両立します。",
    "answerIndex": 0
  }
};
