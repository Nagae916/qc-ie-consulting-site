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
