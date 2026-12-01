export default {
  "id": "term-016",
  "title": "SMED",
  "category": "production",
  "summary": "SMEDを、内段取・外段取の分離により段取時間を短縮する手法として、リードタイム短縮と小ロット化の観点から整理します。",
  "domainId": "production",
  "registeredOn": null,
  "href": "/guides/engineer/smed",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning"
    ],
    "processTags": [
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "シングル段取",
      "Single Minute Exchange of Die",
      "SMED"
    ]
  },
  "related": [
    {
      "id": "term-051",
      "role": "companion",
      "reason": "内段取と外段取の見直しが、品種切替の停止時間をどう減らすか分かります。"
    },
    {
      "id": "term-023",
      "role": "companion",
      "reason": "設備停止の短縮が、注文から出荷までのどの時間に効くか分けて考えられます。"
    },
    {
      "id": "term-050",
      "role": "companion",
      "reason": "短い切替時間が、多品種を小ロットで同じラインに流す条件になります。"
    }
  ],
  "quiz": {
    "question": "設備を止める前に治具を手元へ用意するのは、どちらの段取ですか。",
    "choices": [
      "内段取",
      "外段取",
      "定期点検"
    ],
    "answerIndex": 1,
    "explanation": "設備が動いている間にできる準備なので、停止中に行う内段取と分けられます。"
  }
};
