export default {
  "id": "term-023",
  "title": "リードタイム短縮",
  "category": "production",
  "summary": "リードタイム短縮について、工程滞留、段取時間、情報伝達遅れ、TOC、SMED、ERP/MES/WMS連携を整理します。",
  "domainId": "production",
  "secondaryDomains": ["logistics"],
  "registeredOn": null,
  "href": "/guides/engineer/lead-time-reduction",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning",
      "logistics"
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
      "reason": "設備停止の短縮が、注文から出荷までのどの時間に効くか分けて考えられます。"
    },
    {
      "id": "term-051",
      "role": "companion",
      "reason": "切替時間だけでなく、段取待ちでどれだけ仕事が止まるかも見直せます。"
    },
    {
      "id": "term-050",
      "role": "companion",
      "reason": "小ロット混流で仕掛かりや待ち時間がどう変わるかを考えられます。"
    },
    {
      "id": "term-047",
      "role": "companion",
      "reason": "設備で失った稼働・速度・良品のどこが、注文から出荷までの遅れにつながるか考えられます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "リードタイムを短くするには、機械の加工スピードを上げるのが一番手っ取り早いキュ？",
      "ai": "実はリードタイムの大半は、加工時間ではなく工程間の待ち時間や停滞時間であることが多いピヨ。小ロット化や段取短縮、情報の流れの整流化で『待つ時間』を削る方がはるかに効くピヨ。"
    },
    "birdEyeTakeaway": "リードタイム短縮は受注から納品までの総経過時間から停滞・待ち・段取・運搬のロスを取り除き、納期応答性とキャッシュフローを同時に改善する基本施策。",
    "practicalPoints": [
      "正味加工時間と停滞・待ち・運搬時間を分けて計測し、ボトルネックと最大の滞留箇所を特定する。",
      "段取短縮と小ロット化・一個流しを進め、工程間仕掛り（WIP）を減らすことで待ち時間を大幅に圧縮する。",
      "生産現場だけでなく、受注処理・設計承認・購買手配といった情報リードタイムの滞留も同時に見直す。"
    ]
  },
  "quiz": {
    "question": "加工は短いのに、注文から出荷まで日数がかかります。何を調べますか。",
    "choices": [
      "加工機の運転時間だけ",
      "手配に関係しない会議の件数",
      "手待ち、滞留、移動を含む全体の時間"
    ],
    "answerIndex": 2,
    "explanation": "リードタイムには加工していない待ち時間も含まれます。"
  }
};
