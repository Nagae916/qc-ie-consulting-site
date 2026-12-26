export default {
  "id": "bottleneck",
  "title": "ボトルネック工程（制約条件）",
  "href": "/guides/qc/bottleneck",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 170,
  "summary": "ボトルネック工程（制約条件）は、一連の生産プロセスの中で最も処理能力が低く、工場全体のスループット（生産量）の上限を決定づけている工程です。",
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
      "Bottleneck Process"
    ]
  },
  "related": [
    {
      "id": "term-094",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "line-balancing",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "dbr",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-100",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "ボトルネック工程の1時間の停止は工場全体の1時間の損失に直結するため、稼働維持と段取短縮を最優先する。",
      "非ボトルネック工程をいくらフル稼働させても、ボトルネックの前に仕掛在庫が積み上がるだけで全体生産量は増えない。",
      "ボトルネックの前に不良品チェックを置き、貴重なボトルネック能力を不良品の加工に浪費しないことも有効。"
    ],
    "dialogue": {
      "kyu": "工場の生産量を上げるには、空いている機械も含めて全部の工程を100%フル稼働させるべきだキュ！",
      "ai": "非ボトルネックをフル稼働させると、一番遅いボトルネック工程の前に仕掛品が山積みになるだけピヨ！まずボトルネックを見つけて、そこを止めない・能力を広げることに集中するピヨ。"
    },
    "birdEyeTakeaway": "全体の生産量はボトルネック工程で決まるため、非制約工程の過剰稼働を抑え、ボトルネックの稼働維持と能力拡幅に集中する。",
    "certifications": [
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "TOC（制約条件の理論）に基づき、ボトルネック工程を中心に工場全体の生産量を増やすアプローチとして最も適切なものはどれか？",
    "choices": [
      "ボトルネック工程の停止ロスや不良加工を徹底してなくし、他工程はボトルネックのペースに合わせて動かす",
      "ボトルネック以外の工程をすべて最大稼働させ、ボトルネック前に大量の仕掛在庫を積み上げる",
      "処理能力に余裕がある工程から優先的に最新設備へ更新し、ボトルネック工程は現状維持とする"
    ],
    "explanation": "全体スループットはボトルネックで決まるため、ボトルネックの徹底活用と他工程の従属（ペース合わせ）が原則です。",
    "answerIndex": 0
  }
};
