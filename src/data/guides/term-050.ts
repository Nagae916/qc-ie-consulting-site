export default {
  "id": "term-050",
  "title": "多品種混流生産",
  "category": "production",
  "summary": "多品種混流生産を、需要変化に柔軟に対応しながら、在庫・リードタイム・設備負荷を管理する生産方式として整理します。",
  "domainId": "production",
  "registeredOn": null,
  "href": "/guides/engineer/mixed-model-production",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-016",
      "role": "companion",
      "reason": "短い切替時間が、多品種を小ロットで同じラインに流す条件になります。"
    },
    {
      "id": "term-051",
      "role": "companion",
      "reason": "品種を頻繁に替える運用と、切替にかかる時間のトレードオフが分かります。"
    },
    {
      "id": "term-023",
      "role": "companion",
      "reason": "小ロット混流で仕掛かりや待ち時間がどう変わるかを考えられます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "1つのラインに違う機種を混ぜて流したら、現場が混乱してミスが増えそうキュ？",
      "ai": "準備なしに混ぜると確かに混乱するピヨ。だからこそ標準作業・部品供給のポカヨケ・投入順序の平準化を整えることで、少ない在庫のまま多様な顧客ニーズに素早く応えられる強みになるピヨ。"
    },
    "birdEyeTakeaway": "多品種混流生産は同一ライン上で複数機種を小ロット・連続的に流す方式であり、投入順序計画・多能工化・誤組防止の仕組みによって柔軟性と低在庫を両立する。",
    "practicalPoints": [
      "作業負荷の重い機種が連続しないよう投入順序を平準化し、ライン内の作業遅れや手待ちを防ぐ。",
      "機種ごとの部品取り違いを防ぐため、キット供給・デジタルピッキング・ポカヨケを組み込む。",
      "品種構成の変化にラインバランスを追従させるため、作業者の多能工化と治具の共通化・ワンタッチ切替えを進める。"
    ]
  },
  "quiz": {
    "question": "A型とB型を同じラインで短い周期に混ぜて作るために、整えることは？",
    "choices": [
      "A型だけを年初にすべて作ること",
      "品種を識別しないこと",
      "品種の切替と、品種ごとの標準作業"
    ],
    "answerIndex": 2,
    "explanation": "混流生産では品種の切替に伴う作業の差を管理し、小ロットでも流せるようにします。"
  }
};
