export default {
  "id": "term-082",
  "title": "エネルギー原単位",
  "category": "csr",
  "summary": "エネルギー原単位を、生産量当たりのエネルギー消費、省エネ改善、脱炭素KPIの観点から整理します。",
  "domainId": "csr",
  "registeredOn": null,
  "href": "/guides/engineer/energy-intensity",
  "index": {
    "field": "production",
    "theme": "economics",
    "secondary": [
      "data"
    ],
    "themeTags": [
      "sustainability",
      "economics",
      "methods"
    ],
    "processTags": [
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-081",
      "role": "companion",
      "reason": "ライフサイクルのどこでエネルギーを使っているかを、生産量などの単位にそろえて見られます。"
    },
    {
      "id": "term-083",
      "role": "companion",
      "reason": "エネルギー使用量の改善を排出削減に換算するとき、使用量と排出係数を分けられます。"
    },
    {
      "id": "term-099",
      "role": "companion",
      "reason": "生産量・電力・設備能力の制約を置き、原単位改善につながる案を比較できます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "今月は工場の電気使用量が先月より減ったから、省エネが大成功したキュ？",
      "ai": "生産量が減っただけなら、実は1個あたりの効率は悪化していることもあるピヨ。エネルギー使用量を生産量や稼働実績で割った『エネルギー原単位』で追うことで、本当の効率改善が見えるピヨ。"
    },
    "birdEyeTakeaway": "エネルギー原単位は生産量・売上・延床面積などの活動量1単位あたりのエネルギー消費量を示す効率指標であり、増産・減産の影響を除いて省エネ実力を評価できる。",
    "practicalPoints": [
      "生産量に比例する『変動エネルギー』と待機・空調などの『固定エネルギー』を分離し、減産時の原単位悪化要因を把握する。",
      "設備別・工程別に電力計や流量計で計測を細分化し、アイドリングやエア漏れなどのムダを現場で即座に見つける。",
      "不良品や手直しは分母の良品を増やさず分子のエネルギーだけ増やすため、歩留まり改善を省エネ施策と一体で進める。"
    ]
  },
  "quiz": {
    "question": "800 kWhで400個を作ったとき、製品1個当たりのエネルギー原単位は？",
    "choices": [
      "0.5 kWh/個",
      "2 kWh/個",
      "800 kWh/個"
    ],
    "answerIndex": 1,
    "explanation": "使ったエネルギーを、同じ範囲で数えた製品数量で割ります。"
  }
};
