export default {
  "id": "dispatching-rules",
  "title": "ディスパッチング規則（SPT・EDD等）",
  "href": "/guides/engineer/dispatching-rules",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": [],
  "registeredOn": "2026-12-27",
  "number": 189,
  "summary": "ディスパッチング規則は、ある工程や機械の前で複数の作業が待機しているときに、どの作業を次に着手するか優先順位を決めるためのルール群（SPT・EDD・FCFS・スラック最小順など）です。",
  "unified_group": "生産計画・工程管理（MRP/TOC）",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Dispatching Rules"
    ]
  },
  "related": [
    {
      "id": "term-100",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "bottleneck",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "on-time-delivery-rate",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "SPT（最短処理時間順）は平均滞留時間や平均仕掛品数を最小化するのに優れるが、大物・長時間案件の納期が遅れやすい。",
      "EDD（最早納期順）は最大納期遅れを最小化するのに有効であり、納期遵守を重視する現場で広く使われる。",
      "現場の優先目標（納期厳守か、仕掛削減か、段取替え削減か）に合わせて規則を選び、運用ルールを標準化することが重要。"
    ],
    "dialogue": {
      "kyu": "機械の前に注文がいくつも溜まったとき、来た順番どおりに処理すれば一番公平じゃないかキュ？",
      "ai": "先着順はわかりやすいけど、急ぎの納期品が後回しになったり仕掛が膨らんだりする弱点があるピヨ。納期重視なら最早納期順のEDD、滞留削減なら最短処理時間順のSPTというように目的に合わせて選ぶピヨ。"
    },
    "birdEyeTakeaway": "ディスパッチング規則は待機作業の着手優先順位をルール化し、平均滞留短縮や納期遅れ最小化といった現場目標を実現する仕組み。",
    "certifications": [
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "ディスパッチング規則のうち、複数ある待機作業の「最大納期遅れ」を抑える目的で最も一般的に用いられる規則はどれか？",
    "choices": [
      "到着した順番にそのまま処理する先着順規則",
      "処理時間が最も短い作業から優先して着手する最短処理時間順規則",
      "納期が最も迫っている作業から優先して着手する最早納期順規則"
    ],
    "explanation": "最早納期順（EDD）は最大納期遅れを最小化する性質を持ち、納期遵守を重視する工程で有効です。",
    "answerIndex": 2
  }
};
