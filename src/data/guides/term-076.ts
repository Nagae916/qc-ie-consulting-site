export default {
  "id": "term-076",
  "title": "品質工学",
  "category": "quality",
  "summary": "品質工学を、ばらつきに強い設計、ロバスト設計、損失関数、実験計画の観点から整理します。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/engineer/quality-engineering",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "methods",
      "qms"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "tier": "extended",
    "level": "応用",
    "aliases": []
  },
  "related": [
    {
      "id": "term-017",
      "role": "companion",
      "reason": "頑健な条件と従来条件を比べるとき、何の指標で差を検討するか決められます。"
    },
    {
      "id": "term-055",
      "role": "companion",
      "reason": "想定するノイズも含めて条件を組むと、安定した設計を比較できます。"
    },
    {
      "id": "term-090",
      "role": "companion",
      "reason": "外乱に強い設計かを確かめるには、ばらつく条件と測り方の両方を記録します。"
    },
    {
      "id": "term-074",
      "role": "companion",
      "reason": "性能が不安定になる条件を知ると、故障モードに対する設計上の予防策を選べます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "品質工学って、不良品を検査で厳しく弾くための統計手法のことキュ？",
      "ai": "検査で弾くのではなく、温度変化や部品ばらつきなどの『ノイズ』があっても性能が揺らぎにくい頑健（ロバスト）な設計を効率よく見つけるのが品質工学（タグチメソッド）ピヨ。"
    },
    "birdEyeTakeaway": "品質工学（タグチメソッド）は環境変動や経年劣化などの誤差因子に左右されにくいロバスト設計を、SN比・直交表・品質損失関数を用いて開発上流で実現する手法。",
    "practicalPoints": [
      "制御因子（設計者が選べる条件）と誤差因子（環境やばらつき）を明確に分け、直交表で少ない実験回数から最適条件を探る。",
      "まずばらつきを抑える『SN比』を最大化してから、目標値へ合わせる『感度』を調整する二段階設計を基本とする。",
      "規格内なら損失ゼロとみなさず、目標値からのズレの二乗で社会損失を評価する『損失関数』で経済的な許容差を判断する。"
    ]
  },
  "quiz": {
    "question": "周囲の温度が変わっても性能がぶれにくい設計を検討するとき、何を試しますか。",
    "choices": [
      "室温で最も良かった一回だけを採用する",
      "温度などのばらつく条件も与え、反応が安定する設計条件を探す",
      "ばらつきを見ず平均値だけを選ぶ"
    ],
    "answerIndex": 1,
    "explanation": "品質工学では、避けにくい変動があっても機能を安定させる条件を探します。"
  }
};
