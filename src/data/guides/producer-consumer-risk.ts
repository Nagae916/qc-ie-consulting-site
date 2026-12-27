export default {
  "id": "producer-consumer-risk",
  "title": "生産者危険（α）と消費者危険（β）",
  "href": "/guides/qc/producer-consumer-risk",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [
    "data"
  ],
  "registeredOn": "2026-12-27",
  "number": 135,
  "summary": "生産者危険（α）は本来合格すべき良いロットを誤って不合格にする確率、消費者危険（β）は本来不合格にすべき悪いロットを誤って合格させてしまう確率を指します。",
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
      "Producer's Risk & Consumer's Risk"
    ]
  },
  "related": [
    {
      "id": "oc-curve",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "type1-type2-error",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "aql",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "sampling-inspection",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "サンプルサイズを固定したまま合格判定個数を動かすと、生産者危険と消費者危険は一方が下がると他方が上がるトレードオフになる。",
      "両方の誤判定リスクを同時に小さくするには、サンプルサイズを増やしてOC曲線の傾きを急にする必要がある。",
      "仮説検定における第1種の過誤（α）と第2種の過誤（β）と同じ統計構造であり、セットで理解すると応用が利く。"
    ],
    "dialogue": {
      "kyu": "検査の基準をうんと厳しくすれば、消費者にも生産者にもリスクがゼロになるんじゃないキュ？",
      "ai": "基準を厳しくするだけだと、不良ロットを通す消費者危険は減るけど、良いロットまで突き返す生産者危険が増えてしまうピヨ。両方を同時に減らすにはサンプル数を増やす設計が必要ピヨ。"
    },
    "birdEyeTakeaway": "生産者危険（α）と消費者危険（β）はトレードオフの関係にあり、両立を図るにはOC曲線上でサンプルサイズと基準を設計する。",
    "certifications": [
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "抜取検査における生産者危険と消費者危険の関係として、最も適切なものはどれか？",
    "choices": [
      "サンプル数が一定なら両者はトレードオフの関係にあり、両方を同時に減らすにはサンプル数を増やす必要がある",
      "合格判定基準を厳しくすれば、生産者危険と消費者危険の両方をサンプル数を変えずに同時にゼロへ近づけられる",
      "生産者危険は悪いロットを誤って合格にする確率であり、消費者危険は良いロットを不合格にする確率である"
    ],
    "explanation": "生産者危険は良いロットの誤不合格、消費者危険は悪いロットの誤合格であり、サンプル数一定下ではトレードオフとなります。",
    "answerIndex": 0
  }
};
