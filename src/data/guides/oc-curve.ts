export default {
  "id": "oc-curve",
  "title": "OC曲線（検査特性曲線）",
  "href": "/guides/engineer/oc-curve",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [
    "data"
  ],
  "registeredOn": "2026-12-27",
  "number": 133,
  "summary": "OC曲線（検査特性曲線）は、横軸にロットの真の不適合品率、縦軸にそのロットが抜取検査で合格する確率をとり、検査方式の判別能力を可視化したグラフです。",
  "unified_group": "検査・計測管理",
  "index": {
    "field": "quality",
    "theme": "process",
    "secondary": [],
    "themeTags": [
      "qms",
      "methods"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Operating Characteristic Curve"
    ]
  },
  "related": [
    {
      "id": "sampling-inspection",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "producer-consumer-risk",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "aql",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-017",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "曲線が急峻なほど「良いロットを通し、悪いロットを落とす」という検査の判別力が高いことを示す。",
      "サンプルサイズを増やすと曲線は急になり誤判定が減る一方、検査コストは増加するトレードオフがある。",
      "合格判定個数を厳しくすると曲線は左へずれ、消費者側のリスクは減るが生産者側の不合格リスクが高まる。"
    ],
    "dialogue": {
      "kyu": "抜取検査のルールを決めたら、どれくらい不良ロットを弾けるのか感覚で判断していいキュ？",
      "ai": "感覚ではなくOC曲線で性能を見える化するのが鉄則ピヨ。ロットの不良率ごとに合格確率がどう下がるかを一目で確認でき、サンプル数や合格基準の妥当性を客観的に設計できるピヨ。"
    },
    "birdEyeTakeaway": "OC曲線は抜取検査の「良いロットを通し悪いロットを弾く力」を可視化し、サンプル数と判定基準を合理的に設計するための物差し。",
    "certifications": [
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "抜取検査におけるOC曲線（検査特性曲線）の読み方として、最も適切なものはどれか？",
    "choices": [
      "ロットの不適合品率と合格確率の関係を表し、曲線の傾きが急なほど良否の判別能力が高い",
      "検査員ごとの作業スピードのばらつきを表し、線が水平に近いほど検査精度が高い",
      "設備の稼働時間と故障件数の関係を表し、右肩上がりになるほど品質が安定している"
    ],
    "explanation": "OC曲線は横軸にロットの不適合品率、縦軸に合格確率をとり、傾きが急なほど良いロットと悪いロットを鋭く見分けられます。",
    "answerIndex": 0
  }
};
