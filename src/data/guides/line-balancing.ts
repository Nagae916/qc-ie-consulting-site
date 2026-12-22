export default {
  "id": "line-balancing",
  "title": "ラインバランシング（編成効率）",
  "href": "/guides/qc/line-balancing",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": [],
  "registeredOn": "2026-12-22",
  "number": 169,
  "summary": "ラインバランシング（編成効率）は、流れ作業の各工程へ作業要素を均等に割り振り、ボトルネックによる手待ち時間（バランスロス）を最小化して生産効率を高める手法です。",
  "unified_group": "作業管理・IE・レイアウト",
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
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Line Balancing"
    ]
  },
  "related": [
    {
      "id": "takt-time",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-094",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "cell-production",
      "role": "next",
      "reason": "発展"
    }
  ],
  "body": {
    "practicalPoints": [
      "編成効率は「全工程の作業時間合計 ÷（工程数 × サイクルタイム）」で評価する。",
      "サイクルタイムを決めている最長工程（ボトルネック）の作業を他工程へ移すか改善するのが最優先。",
      "工程数を増やすとサイクルタイムは縮むが、空き時間が増えて編成効率が下がるトレードオフに注意。"
    ],
    "dialogue": {
      "kyu": "どの工程でもいいから作業時間を縮めれば、ライン全体の編成効率は上がるキュ？",
      "ai": "非ボトルネックの工程だけ速くしても全体のペースは変わらず、むしろ手待ち時間が増えて編成効率が下がるピヨ！まず最長工程（ボトルネック）に手を打つのが鉄則ピヨ。"
    },
    "birdEyeTakeaway": "ラインバランシングはボトルネック工程の平坦化で遊び時間を削り、需要ペースと編成効率のバランスをとる。",
    "certifications": [
      {
        "certId": "biz-career-production"
      },
      {
        "certId": "sme-consultant"
      }
    ]
  },
  "quiz": {
    "question": "ラインバランシングで編成効率を高めるための改善手順として、最も適切なものはどれか？",
    "choices": [
      "最長作業時間のボトルネック工程を特定し、作業分割や他工程への再配分で工程間のばらつきを平準化する",
      "すでに最も作業時間が短い工程をさらに自動化し、待機時間を増やす",
      "各工程の作業時間は変えずに、作業者の人数だけを増やして一人あたりの負担を均す"
    ],
    "explanation": "ボトルネック工程の作業時間を縮め、工程間の負荷を平準化することで編成効率が向上します。",
    "answerIndex": 0
  }
};
