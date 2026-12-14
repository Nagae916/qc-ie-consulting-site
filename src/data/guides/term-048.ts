export default {
  "id": "term-048",
  "title": "JIT",
  "category": "production",
  "summary": "JITを、必要なものを必要な時に必要な量だけ供給する生産方式として、在庫削減・平準化・リードタイム短縮の観点から整理します。",
  "domainId": "production",
  "secondaryDomains": ["logistics"],
  "registeredOn": null,
  "href": "/guides/engineer/jit",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning",
      "logistics"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "ジャストインタイム",
      "Just in Time",
      "JIT"
    ]
  },
  "related": [
    {
      "id": "term-049",
      "role": "companion",
      "reason": "必要量だけ流すには、短い周期で品種と数量の偏りをならす考え方が役立ちます。"
    },
    {
      "id": "term-094",
      "role": "companion",
      "reason": "後工程の必要量に合わせる際、制約工程を追い越して作りすぎないようにできます。"
    },
    {
      "id": "term-098",
      "role": "companion",
      "reason": "補充単位を小さくするには、似た部品を同じ工程群で作れる設計が役立ちます。"
    },
    {
      "id": "term-051",
      "role": "companion",
      "reason": "必要な量を小ロットで作るために、切替時間を縮める理由が分かります。"
    }
  ],
  "quiz": {
    "question": "JITで部品を補充する基本はどれですか。",
    "choices": [
      "後工程が使った量を、必要な時期に補う",
      "前工程が最大量を作って毎回押し込む",
      "納期を見ず一定量を作り置きする"
    ],
    "answerIndex": 0,
    "explanation": "必要なものを必要な量・時期に流して、余分な在庫と滞留を抑えます。"
  }
};
