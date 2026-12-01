export default {
  "id": "term-092",
  "title": "物流制約",
  "category": "production",
  "summary": "輸送能力、荷役時間、人員など、予定どおりに運ぶための制約を調べる。",
  "domainId": "logistics",
  "registeredOn": null,
  "href": "/guides/engineer/logistics-2024#transport-capacity",
  "index": {
    "field": "production",
    "theme": "logistics",
    "secondary": [],
    "themeTags": [
      "logistics",
      "risk"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-032",
      "role": "companion",
      "reason": "使える車両や時間が限られるとき、代替輸送でも吸収できない区間が見えます。"
    },
    {
      "id": "term-034",
      "role": "companion",
      "reason": "物流責任者の判断に、配車だけでなく拠点・荷役などの制約を入れられます。"
    },
    {
      "id": "term-035",
      "role": "companion",
      "reason": "物流能力の不足を、荷待ち、走行時間、車両不足のどこで起きたかに分けられます。"
    }
  ],
  "quiz": {
    "question": "出荷が遅い原因が、車両不足か待機かを分けるには？",
    "choices": [
      "輸送費の合計だけを見る",
      "出荷伝票を廃棄する",
      "配車の記録に加え、荷待ち・荷役と実際の走行時間を調べる"
    ],
    "answerIndex": 2,
    "explanation": "輸送の内訳を測ると、車両の追加と業務改善のどちらが効くかを見分けられます。"
  }
};
