export default {
  "id": "progress-control",
  "title": "進捗管理（流動数曲線・カムアップ）",
  "href": "/guides/engineer/progress-control",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": [],
  "registeredOn": "2026-12-27",
  "number": 187,
  "summary": "進捗管理は、生産計画に対する実績の進み具合を継続的に把握し、遅れや滞留が生じた際に迅速に挽回策を打つ工程統制活動であり、流動数曲線やカムアップシステムが代表手法です。",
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
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Progress Control"
    ]
  },
  "related": [
    {
      "id": "term-007",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-023",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "流動数曲線は横軸に時間、縦軸に累積数量をとり、投入曲線と産出曲線の縦の差が仕掛品量、横の差が滞留時間（リードタイム）を直感的に示す。",
      "カムアップシステムは日程順に伝票や作業票を管理箱へ並べ、期限が来たのに完了していない案件を自動的に浮かび上がらせる手法。",
      "進捗管理の目的は「遅れの記録」ではなく、ボトルネックや欠品の予兆を早めに掴んで納期遅延を未然に防ぐことにある。"
    ],
    "dialogue": {
      "kyu": "流動数曲線って、投入と完成のグラフを2本描くだけで何がそんなに便利なのかキュ？",
      "ai": "2本の線のすき間を見るだけで、今の仕掛在庫とリードタイムが一瞬でわかるピヨ！縦の幅が広がれば仕掛が溜まりすぎ、横の幅が広がれば納期が遅れ始めているサインとしてすぐ手を打てるピヨ。"
    },
    "birdEyeTakeaway": "進捗管理は流動数曲線やカムアップで計画と実績のズレを早期に可視化し、仕掛滞留と納期遅延を未然に防ぐ統制技術。",
    "certifications": [
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "流動数曲線において、投入曲線と産出曲線の間にできる「縦の差」と「横の差」が表す組み合わせとして正しいものはどれか？",
    "choices": [
      "縦の差が設備稼働率を表し、横の差が製品単価を表す",
      "縦の差が工程内の仕掛品量を表し、横の差が滞留時間（リードタイム）を表す",
      "縦の差が不適合品率を表し、横の差が作業員数を表す"
    ],
    "explanation": "流動数曲線では、ある時点における投入累積と産出累積の縦の差が仕掛品量、同じ累積数量に達するまでの横の差がリードタイムを示します。",
    "answerIndex": 1
  }
};
