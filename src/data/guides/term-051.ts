export default {
  "id": "term-051",
  "title": "段取短縮",
  "category": "production",
  "summary": "段取短縮を、小ロット化、リードタイム短縮、多品種対応、稼働率改善に接続する改善手法として整理します。",
  "domainId": "production",
  "registeredOn": null,
  "href": "/guides/engineer/setup-time-reduction",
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
      "reason": "内段取と外段取の見直しが、品種切替の停止時間をどう減らすか分かります。"
    },
    {
      "id": "term-023",
      "role": "companion",
      "reason": "切替時間だけでなく、段取待ちでどれだけ仕事が止まるかも見直せます。"
    },
    {
      "id": "term-050",
      "role": "companion",
      "reason": "品種を頻繁に替える運用と、切替にかかる時間のトレードオフが分かります。"
    },
    {
      "id": "term-048",
      "role": "companion",
      "reason": "必要な量を小ロットで作るために、切替時間を縮める理由が分かります。"
    }
  ],
  "quiz": {
    "question": "段取時間短縮の効果を比べるには、何をそろえて測りますか。",
    "choices": [
      "旧品の終了から次品の安定した生産開始までの区間",
      "最も早かった担当者の印象だけ",
      "段取後の月間売上だけ"
    ],
    "answerIndex": 0,
    "explanation": "開始と終了の定義をそろえると、作業の移し替えも含めて効果を確認できます。"
  }
};
