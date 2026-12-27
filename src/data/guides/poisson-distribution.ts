export default {
  "id": "poisson-distribution",
  "title": "ポアソン分布",
  "href": "/guides/engineer/poisson-distribution",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 402,
  "summary": "ポアソン分布は、一定の時間・長さ・面積あたりにめったに起きない事象が平均して一定回数発生するとき、その実際の発生回数が従う離散確率分布です。",
  "unified_group": "確率分布・信頼性統計",
  "index": {
    "field": "data",
    "theme": "methods",
    "secondary": [],
    "themeTags": [
      "methods"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Poisson Distribution"
    ]
  },
  "related": [
    {
      "id": "binomial-distribution",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "exponential-distribution",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-009",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "平均と分散が同じ値（パラメータλ）になるという美しい性質を持ち、c管理図・u管理図の理論基盤になっている。",
      "1時間あたりの設備故障件数、布地1平方メートルあたりの織り傷数、1日あたりの問い合わせ件数などに適用される。",
      "二項分布で試行回数nが非常に大きく発生確率pが非常に小さいときの極限近似としても現れる。"
    ],
    "dialogue": {
      "kyu": "二項分布とポアソン分布って、現場ではどうやって使い分ければいいんだキュ？",
      "ai": "『全部で何個調べたか（n）』が決まっている不良個数は二項分布、一定時間や一定面積あたりの『傷の数・故障件数』のように上限回数がない希少事象はポアソン分布と覚えるとスッキリピヨ！"
    },
    "birdEyeTakeaway": "ポアソン分布は一定時間・面積あたりの希少事象の発生回数を表し、平均と分散が一致する性質でc/u管理図を支える。",
    "certifications": [
      {
        "certId": "toukei-2"
      },
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "ポアソン分布の特徴および適用場面として、最も適切なものはどれか？",
    "choices": [
      "一定時間あたりの故障件数や一定面積あたりの欠点数など希少事象の回数に適用され、平均と分散が等しい",
      "製品の長さや温度など連続的に変化する測定値に適用され、必ず左右対称の釣り鐘型になる",
      "必ず上限回数が十回以下に限定された実験にしか適用できない"
    ],
    "explanation": "ポアソン分布は単位時間・面積あたりのランダムな希少事象の発生回数を表し、期待値と分散がともにλで一致します。",
    "answerIndex": 0
  }
};
