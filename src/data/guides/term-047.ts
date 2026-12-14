export default {
  "id": "term-047",
  "title": "OEE",
  "category": "production",
  "summary": "OEEを、設備停止、性能低下、品質損失を可視化し、生産性改善に活用する指標として整理します。",
  "domainId": "production",
  "secondaryDomains": ["data"],
  "registeredOn": null,
  "href": "/guides/engineer/oee",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [
      "data"
    ],
    "themeTags": [
      "planning",
      "economics"
    ],
    "processTags": [
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "設備総合効率",
      "OEE"
    ]
  },
  "related": [
    {
      "id": "term-013",
      "role": "companion",
      "reason": "設備が使えるかに加え、速度低下や不良も含めて生産の損失を見ます。"
    },
    {
      "id": "term-012",
      "role": "companion",
      "reason": "交換式部品の寿命が短いと、部品交換による設備の停止が増えないか確認できます。"
    },
    {
      "id": "term-010",
      "role": "companion",
      "reason": "復旧を早めた効果が、設備効率の停止損失と、それ以外の損失のどちらに現れたか分かります。"
    },
    {
      "id": "term-023",
      "role": "companion",
      "reason": "設備で失った稼働・速度・良品のどこが、注文から出荷までの遅れにつながるか考えられます。"
    }
  ],
  "quiz": {
    "question": "故障がない日でもOEEが低いとき、何を確認しますか。",
    "choices": [
      "故障件数だけ",
      "製品の販売価格だけ",
      "運転速度の低下や不良による損失"
    ],
    "answerIndex": 2,
    "explanation": "OEEは稼働、性能、良品の三つの面から設備の損失を見ます。"
  }
};
