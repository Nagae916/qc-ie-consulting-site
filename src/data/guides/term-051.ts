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
  "supplement": {
    "dialogue": {
      "kyu": "段取替えに時間がかかるなら、1回の生産ロットを大きくして回数を減らせばいいキュ？",
      "ai": "ロットを大きくすると仕掛り在庫とリードタイムが一気に膨らんでしまうピヨ。機械を止めて行う『内段取』を稼働中にできる『外段取』へ移し、切替え自体を短くするのが小ロット生産への近道ピヨ。"
    },
    "birdEyeTakeaway": "段取短縮（シングル段取／SMED）は内段取と外段取の分離・転換と調整作業の排除によって切替え停止時間を激減させ、小ロット・平準化生産を可能にする改善手法。",
    "practicalPoints": [
      "現行の段取作業をビデオ等で詳細観察し、設備停止中にしかできない『内段取』と稼働中に準備できる『外段取』に分類する。",
      "金型・治具の事前準備や予熱、工具の専用定置化によって、内段取作業を極力外段取へ移管する。",
      "ボルト締めのワンタッチ化や位置決めピン・ゲージの標準化で、熟練頼みの微調整と試し打ちをなくす。"
    ]
  },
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
