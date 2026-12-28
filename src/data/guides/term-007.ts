export default {
  "id": "term-007",
  "title": "工程管理",
  "featuredOnMap": true,
  "category": "production",
  "summary": "工程管理は、定められた品質・数量・納期の製品を最も経済的に生産するため、生産計画の立案から作業の手配・進捗管理・余力管理・現品管理までを一貫して統制する生産管理の中核活動です。",
  "domainId": "production",
  "registeredOn": null,
  "href": "/guides/engineer/process-control",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning",
      "methods"
    ],
    "processTags": [
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "Production / Process Control"
    ]
  },
  "related": [
    {
      "id": "term-008",
      "role": "companion",
      "reason": "工程の実績を時系列で置くと、いつもと違う変動が起きた回を見つけられます。"
    },
    {
      "id": "term-052",
      "role": "companion",
      "reason": "工程で見つけた差を、種類別の件数や要因の図で整理して調査できます。"
    },
    {
      "id": "term-054",
      "role": "companion",
      "reason": "工程が管理された後、今のばらつきで規格を満たせるか判断できます。"
    }
  ],
  "quiz": {
    "question": "工程管理における「生産統制」の役割として、最も適切なものはどれか？",
    "choices": [
      "作業指示の差立を行い、進捗・設備余力・現品の状況を把握して計画とのズレを是正する",
      "一度立てた生産計画は現場の状況にかかわらず変更せず、月末にまとめて遅れを集計する",
      "製造現場の負荷は確認せず、営業部門の希望納期だけをそのまま作業者へ伝える"
    ],
    "explanation": "生産統制は差立・進捗管理・余力管理・現品管理を通じて、計画と実績のギャップを早期に是正する活動です。",
    "answerIndex": 0
  },
  "secondaryDomains": [
    "design-qa"
  ],
  "body": {
    "practicalPoints": [
      "大きく「生産計画（手順・工数・日程計画）」と「生産統制（差立・進捗管理・余力管理・現品管理）」の2本柱で機能する。",
      "計画を作って終わりではなく、実績との差異（遅れ・仕掛増・設備負荷の偏り）を早期に捉えてリカバリーする循環が要になる。",
      "ボトルネック工程の負荷と仕掛在庫を見える化することで、リードタイム短縮と納期遵守率向上を同時に狙える。"
    ],
    "dialogue": {
      "kyu": "立派な生産計画表を月初に作っておけば、工程管理はもうバッチリだキュ？",
      "ai": "計画はスタートラインにすぎないピヨ。現場では急な欠品や設備トラブルが起きるから、進捗・余力・現品のズレを日々つかんで手を打つ生産統制まで回してこそ工程管理ピヨ。"
    },
    "birdEyeTakeaway": "工程管理は「計画」と「統制（進捗・余力・現品）」を一体で回し、QCDと納期を守り抜く工場運営の司令塔。",
    "certifications": [
      {
        "certId": "biz-career-production"
      },
      {
        "certId": "pe-ie"
      }
    ],
    "skillTree": [
      {
        "id": "term-006",
        "role": "prerequisite"
      },
      {
        "id": "progress-control",
        "role": "companion"
      },
      {
        "id": "mps",
        "role": "companion"
      },
      {
        "id": "jidoka",
        "role": "next"
      }
    ]
  }
};
