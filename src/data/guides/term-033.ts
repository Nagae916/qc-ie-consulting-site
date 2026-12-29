export default {
  "id": "term-033",
  "title": "ユニットロード",
  "category": "production",
  "summary": "ユニットロードを、荷姿標準化、荷役効率化、物流2024年問題への対応の観点から整理します。",
  "domainId": "logistics",
  "registeredOn": null,
  "href": "/guides/engineer/unit-load",
  "index": {
    "field": "production",
    "theme": "logistics",
    "secondary": [],
    "themeTags": [
      "logistics",
      "planning"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "tier": "extended",
    "level": "入門",
    "aliases": []
  },
  "related": [
    {
      "id": "term-030",
      "role": "companion",
      "reason": "パレットの単位で在庫と保管場所を記録すれば、荷役をまとめる効果を追えます。"
    },
    {
      "id": "term-031",
      "role": "companion",
      "reason": "荷物をまとめる単位が定まると、車両ごとの積載数や配送計画が立てやすくなります。"
    },
    {
      "id": "term-061",
      "role": "companion",
      "reason": "容器やパレットに識別を付けると、荷役単位と中身の記録を対応づけられます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "バラ積みの方がトラックの隙間までぎっしり積めて効率がいい気がするキュ？",
      "ai": "積載容積は増えても、発着の両方で手荷役と長い荷待ち時間が発生してしまうピヨ。パレットやコンテナ単位にまとめて機械荷役できるようにするユニットロード化が、全体の時間と労力を大きく減らすピヨ。"
    },
    "birdEyeTakeaway": "ユニットロードは複数の貨物をパレットやコンテナの標準単位に集約し、発地から着地まで積み替えずに一貫機械荷役を可能にする物流標準化の基本。",
    "practicalPoints": [
      "輸送車両の荷台寸法・倉庫ラック・パレット規格（T11型など）をモジュール整合させ、積載効率と荷役効率を両立する。",
      "荷崩れ防止のラップ・バンド固定や積み付けパターンを標準化し、輸送品質と安全性を確保する。",
      "パレットの回収・レンタル運用（一貫パレチゼーション）を取引先と合意し、着地での積み替え作業をなくす。"
    ]
  },
  "quiz": {
    "question": "荷役をまとめて行うユニットロードの例はどれですか。",
    "choices": [
      "複数の箱をパレットにまとめ、単位として運ぶ",
      "箱ごとに一つずつ手運びする",
      "納品書だけを束ねる"
    ],
    "answerIndex": 0,
    "explanation": "荷物の単位をそろえると、持ち替えや積み替えをまとめられます。"
  }
};
