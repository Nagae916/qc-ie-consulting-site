export default {
  "id": "binomial-distribution",
  "title": "二項分布",
  "href": "/guides/engineer/binomial-distribution",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 401,
  "summary": "二項分布は、成功か失敗か（良品か不良品か）の2通りの結果が出る独立な試行を一定回数繰り返したとき、成功（または不良）が何回起きるかを表す代表的な離散確率分布です。",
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
      "Binomial Distribution"
    ]
  },
  "related": [
    {
      "id": "population-vs-sample",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "poisson-distribution",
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
      "「試行回数nが固定」「各回の発生確率pが一定」「各回が互いに独立」の3条件を満たす場面に適用する。",
      "抜取検査での不良個数（復元抽出または大ロットからの抽出）や、不適合率pの工程での不良発生件数のモデルになる。",
      "試行回数nが大きくpが極端に小さくないときは、正規分布で精度よく近似できる。"
    ],
    "dialogue": {
      "kyu": "サイコロを10回振ったときの1の目の回数も、抜取検査の不良個数も同じ分布で計算できるキュ？",
      "ai": "そうピヨ！『当たりかハズレかの2択』『毎回同じ確率』『互いに独立』の3条件がそろえば、どちらも二項分布でズバリ確率を計算できるピヨ。"
    },
    "birdEyeTakeaway": "二項分布は「一定確率の2択をn回独立に繰り返すときの回数」を表し、抜取検査や品質管理の基本モデルになる。",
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
    "question": "二項分布を適用するのが最も適切なデータ・事象の例はどれか？",
    "choices": [
      "不適合率一定の工程から独立に二十個を抜き取ったときに含まれる不適合品の個数",
      "工場で加工した金属シャフトの長さや重さなど、連続的に変化する寸法データ",
      "上限回数が決まっていない一時間あたりにコールセンターへかかってくる電話の件数"
    ],
    "explanation": "固定回数nの独立なベルヌーイ試行における成功・不良の個数が二項分布に従います。",
    "answerIndex": 0
  }
};
