export default {
  "id": "environmental-stress-screening",
  "title": "スクリーニング（バーンイン）",
  "href": "/guides/qc/environmental-stress-screening",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 126,
  "summary": "スクリーニング（バーンイン）は、出荷前の全数または対象製品に一定時間の通電や温度サイクルなどの負荷を与え、初期故障を起こす潜在不良品をあらかじめ炙り出して取り除く手法です。",
  "unified_group": "信頼性・安全設計・FMEA/FTA",
  "index": {
    "field": "quality",
    "theme": "reliability",
    "secondary": [],
    "themeTags": [
      "risk"
    ],
    "processTags": [
      "design",
      "service"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Environmental Stress Screening / Burn-in"
    ]
  },
  "related": [
    {
      "id": "bathtub-curve",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "initial-flow-control",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "accelerated-life-testing",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-009",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "バスタブ曲線の初期故障期（故障率が時間とともに下がる期間）の製品に有効であり、市場出荷後の初期トラブルを激減させる。",
      "負荷が強すぎたり長すぎたりすると、良品まで劣化させて寿命を削ってしまうため、適正な条件設定が不可欠。",
      "スクリーニングはあくまで流出防止の対症療法であり、炙り出した不良の原因を設計・製造へフィードバックして無くすことが本質。"
    ],
    "dialogue": {
      "kyu": "出荷前にバーンインで初期不良を全部弾けているから、製造工程の改善はもうしなくていいキュ？",
      "ai": "バーンインは電気代も時間もかかるし、良品に負担をかけるリスクもあるピヨ。市場流出を防ぐ防波堤として使いつつ、見つかった初期不良の原因を設計や工程で潰して『バーンイン不要』を目指すのが本筋ピヨ！"
    },
    "birdEyeTakeaway": "スクリーニング（バーンイン）は初期故障品を市場出荷前に除去する有効策だが、根本原因を工程改善へ戻して不要化を目指す。",
    "certifications": [
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "スクリーニング（バーンイン）を信頼性管理へ適切に組み込む考え方として、最も適切なものはどれか？",
    "choices": [
      "初期故障品の市場流出を防ぎつつ、検出した不良原因を設計・製造へフィードバックして発生自体を減らす",
      "良品の寿命がどれだけ縮んでも構わないため、可能な限り過酷な条件で長期間負荷をかけ続ける",
      "摩耗故障期に入った古い設備の寿命を延ばすために、出荷後ではなく廃棄直前に実施する"
    ],
    "explanation": "スクリーニングは初期故障の除去に有効ですが、良品劣化を避ける条件設計と原因の工程フィードバックが不可欠です。",
    "answerIndex": 0
  }
};
