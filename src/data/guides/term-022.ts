export default {
  "id": "term-022",
  "title": "デカップリングポイント",
  "category": "production",
  "summary": "デカップリングポイントを、見込生産と受注生産の境界、在庫配置、短納期対応の観点から整理します。",
  "domainId": "logistics",
  "secondaryDomains": ["production"],
  "registeredOn": null,
  "href": "/guides/engineer/decoupling-point",
  "index": {
    "field": "production",
    "theme": "supply",
    "secondary": [],
    "themeTags": [
      "logistics",
      "planning"
    ],
    "processTags": [
      "plan",
      "design",
      "ship"
    ],
    "tier": "extended",
    "level": "応用",
    "aliases": []
  },
  "related": [
    {
      "id": "term-024",
      "role": "companion",
      "reason": "見込みから受注へ切り替える場所を決めると、在庫を置く場所と狙いが定まります。"
    },
    {
      "id": "term-026",
      "role": "companion",
      "reason": "どこまで在庫で持つかによって、注文に応えるまでの時間が変わります。"
    },
    {
      "id": "term-102",
      "role": "companion",
      "reason": "実需が補充や仕上げを引き起こす場所を、供給の流れで確認できます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "見込生産と受注生産は、どちらか一方に統一した方が管理しやすいんじゃないキュ？",
      "ai": "全部を受注生産にすると納期が長くなり、全部を見込生産にすると在庫リスクが膨らむピヨ。予測で先に作る範囲と受注後に仕上げる範囲の境界線を戦略的に決めるのがデカップリングポイントピヨ。"
    },
    "birdEyeTakeaway": "デカップリングポイントは予測駆動（プッシュ）と受注駆動（プル）を切り替える在庫保持点であり、納期応答性と在庫リスクの最適バランスを決める設計軸。",
    "practicalPoints": [
      "顧客が許容する納期と自社の調達・製造リードタイムを比較し、在庫を置く工程（完成品・半製品・部品）を決める。",
      "上流は標準化・モジュール化で効率を追求し、下流は受注後の最終組立や仕様分岐で多様性に応える。",
      "市場の需要変動や製品ライフサイクルの変化に合わせて、境界点の位置を定期的に見直す。"
    ]
  },
  "quiz": {
    "question": "共通部品を先に作り、注文が来てから仕上げる場合、デカップリングポイントはどこですか。",
    "choices": [
      "顧客に届いた後",
      "共通部品を持ち、注文を受けて仕上げに移る位置",
      "設備を購入した時点"
    ],
    "answerIndex": 1,
    "explanation": "予測で進める部分と、実際の注文で進める部分の境界です。"
  }
};
