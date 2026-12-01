export default {
  "id": "term-100",
  "title": "スケジューリング・APS",
  "category": "production",
  "summary": "作業順序と納期を決めるスケジューリングと、能力・材料・人員などの制約を同時に扱うAPSを整理します。",
  "domainId": "production",
  "registeredOn": null,
  "href": "/guides/engineer/scheduling",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning",
      "digital"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "応用",
    "aliases": [
      "APS",
      "Advanced Planning and Scheduling"
    ]
  },
  "related": [
    {
      "id": "term-053",
      "role": "companion",
      "reason": "計画の前提や工程の依存を整理してから、日程作成に使う制約へ落とし込めます。"
    },
    {
      "id": "term-058",
      "role": "companion",
      "reason": "工程の実績を返すと、遅れや能力不足に合わせて計画を見直せます。"
    },
    {
      "id": "term-062",
      "role": "companion",
      "reason": "仮想モデルで日程変更の影響を確認し、実行できる案を比較できます。"
    }
  ],
  "quiz": {
    "question": "APSで工程の順番を決める際、何を反映させますか。",
    "choices": [
      "注文番号の順だけ",
      "設備や人員の使える時間、工程順、納期の制約",
      "設備は常に無限に使えるという前提"
    ],
    "answerIndex": 1,
    "explanation": "有限な能力と工程条件を反映することで、実行できる日程を作ります。"
  }
};
