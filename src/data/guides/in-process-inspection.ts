export default {
  "id": "in-process-inspection",
  "title": "工程内検査",
  "href": "/guides/qc/in-process-inspection",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [],
  "registeredOn": "2026-12-27",
  "number": 137,
  "summary": "工程内検査は、製造プロセスの途中の要所で仕掛品や半製品の品質を確認し、不良品を後工程へ流さないようにするとともに工程異常を早期に検知する検査です。",
  "unified_group": "検査・計測管理",
  "index": {
    "field": "quality",
    "theme": "process",
    "secondary": [],
    "themeTags": [
      "qms",
      "methods"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "In-Process Inspection"
    ]
  },
  "related": [
    {
      "id": "incoming-inspection",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "final-inspection",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "self-inspection",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "qa-network",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "最終工程でまとめて不良を発見するよりも、発生源の近くで止めることで無駄な加工コストと手直し工数を抑えられる。",
      "加工後に見えなくなる内部構造や、一度不良になると修復できない不可逆工程の直後に配置すると効果が高い。",
      "検査結果を作業条件の調整へ即時フィードバックすることで、単なる選別から「工程管理」へと役割を広げられる。"
    ],
    "dialogue": {
      "kyu": "最後に出荷検査をするなら、途中の工程内検査は省いたほうが作業が早くなるんじゃないかキュ？",
      "ai": "不良品にさらに加工を重ねてから捨てるのが一番のムダピヨ。特に後で隠れてしまう箇所や修復できない工程の直後に工程内検査を置けば、異常をすぐ止めて損失を最小限に抑えられるピヨ。"
    },
    "birdEyeTakeaway": "工程内検査は「後工程に不良を流さない」防波堤であり、発生源の近くで異常を捉えて無駄な加工損失を防ぐ仕組み。",
    "certifications": [
      {
        "certId": "qc-kentei"
      },
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "工程内検査を配置するポイントとして、特に優先度が高い箇所はどれか？",
    "choices": [
      "すべての工程の前後にもれなく専任検査員を配置し、作業時間を倍増させる箇所",
      "後工程で隠れて検査できなくなる箇所や、不良になると修復できない重要な加工の直後",
      "過去に一度も不適合が起きておらず、目視でも容易に判別できる梱包作業の直前"
    ],
    "explanation": "後工程で確認不能になる部位や不可逆工程の直後に工程内検査を置くことで、手戻りと流出リスクを大きく減らせます。",
    "answerIndex": 1
  }
};
