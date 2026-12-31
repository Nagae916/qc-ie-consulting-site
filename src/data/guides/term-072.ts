export default {
  "id": "term-072",
  "title": "DFM/DFA",
  "category": "production",
  "summary": "DFM/DFAを、製造性・組立性を設計段階で作り込む考え方として整理します。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/engineer/dfm-dfa",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [
      "quality"
    ],
    "themeTags": [
      "planning",
      "qms"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "製造性設計",
      "組立性設計",
      "Design for Manufacturing",
      "Design for Assembly"
    ]
  },
  "related": [
    {
      "id": "term-069",
      "role": "companion",
      "reason": "設計の根拠を残しておくと、製造や組立がしやすくなる変更を追えます。"
    },
    {
      "id": "term-070",
      "role": "companion",
      "reason": "作りにくさを設計へ戻すには、設計と生産準備のやり取りが重要です。"
    },
    {
      "id": "term-071",
      "role": "companion",
      "reason": "設計を替えたとき、組立順、使う設備、標準作業のどこが変わるか確かめられます。"
    },
    {
      "id": "term-077",
      "role": "companion",
      "reason": "組立のしやすさを変える案を、必要機能と費用の両方から見直せます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "設計者は性能だけ追求して、作りやすさは工場の現場が工夫すればいいんじゃないキュ？",
      "ai": "製品コストと不良リスクの大半は設計段階で決まってしまうピヨ。加工しやすさ（DFM）と組み立てやすさ（DFA）を設計初期に織り込むことで、原価低減と品質安定を同時に叶えられるピヨ。"
    },
    "birdEyeTakeaway": "DFM（製造容易性設計）とDFA（組立容易性設計）は設計段階から加工・組立のしやすさと誤組防止を織り込み、原価・工数・不良率を源流で抑える設計手法。",
    "practicalPoints": [
      "部品点数の削減・締結方法の統一・対称形状や誤組防止形状（ポカヨケ）の採用で組立工数とミスを減らす。",
      "過剰な公差指定を避け、工程能力に見合った公差設計と標準加工法で加工コストと歩留まり悪化を防ぐ。",
      "設計レビューに生産技術・製造・調達担当者が参加し、試作前に量産性の課題を洗い出して図面へ反映する。"
    ]
  },
  "quiz": {
    "question": "部品の向き違いを組立時に起こしにくくする設計は、どちらの観点ですか。",
    "choices": [
      "組み立てやすさを設計するDFA",
      "売上目標を設定するKGI",
      "故障までの平均を測るMTBF"
    ],
    "answerIndex": 0,
    "explanation": "DFAは部品を正しい向きと順序で組み立てやすくする設計です。"
  }
};
