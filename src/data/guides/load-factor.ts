export default {
  "id": "load-factor",
  "title": "積載率と実車率",
  "href": "/guides/engineer/load-factor",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": [
    "management"
  ],
  "registeredOn": "2026-12-26",
  "number": 229,
  "summary": "積載率はトラックの最大積載量（または容積）に対して実際に荷物をどれだけ積んでいるかの割合、実車率は総走行距離のうち荷物を積んで走った距離の割合を示す輸配送効率指標です。",
  "unified_group": "輸配送・物流DX・2024年問題",
  "index": {
    "field": "production",
    "theme": "logistics",
    "secondary": [],
    "themeTags": [
      "logistics"
    ],
    "processTags": [
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Load Factor & Loaded Mile Ratio"
    ]
  },
  "related": [
    {
      "id": "term-031",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "milk-run",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "joint-delivery",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-083",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "行きは満載でも帰りが空荷だと実車率は50%に落ちるため、帰り荷の確保（求貨求車・共同輸送）が輸送効率を大きく左右する。",
      "積載率と実車率を掛け合わせた「実働積載効率」を追うことで、トラック1台あたりの輸送生産性を正確に評価できる。",
      "小口・急ぎのチャーター便乱発を見直し、納品日集約や荷姿標準化を行うことが積載率向上の王道。"
    ],
    "dialogue": {
      "kyu": "トラックに荷物をパンパンに積んで出発したから、輸送効率は100点満点だキュ！",
      "ai": "行きの積載率が満点でも、帰りが空っぽで戻ってきたら『実車率』は半分になっちゃうピヨ！行きだけでなく帰り荷の確保や共同配送で、積載率と実車率の両方を高めるのがプロの物流管理ピヨ。"
    },
    "birdEyeTakeaway": "積載率（どれだけ積んだか）と実車率（空走を減らせたか）の2軸をセットで改善し、輸送コストとCO2を大幅に削減する。",
    "certifications": [
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "トラック輸送の効率指標である「積載率」と「実車率」の改善策として、最も適切なものはどれか？",
    "choices": [
      "納品日の集約や共同配送で積載率を高めつつ、帰り荷の確保で空車走行を減らして実車率も向上させる",
      "実車率を高めるため、積載率が低くても荷物を少しずつ小分けにして毎日何度も往復させる",
      "行きの積載率だけを確認し、帰りの空車走行距離は効率指標に含めない"
    ],
    "explanation": "積載率向上（集約・混載）と実車率向上（帰り荷確保・空走削減）の両輪で輸配送生産性を高めます。",
    "answerIndex": 0
  }
};
