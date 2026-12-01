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
