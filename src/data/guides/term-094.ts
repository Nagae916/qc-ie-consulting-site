export default {
  "id": "term-094",
  "title": "TOC理論",
  "category": "production",
  "summary": "TOC理論について、制約資源、ボトルネック、DBR、5ステップを整理し、技術士第二次試験 経営工学部門の答案作成に使える形でまとめます。",
  "domainId": "production",
  "registeredOn": null,
  "href": "/guides/engineer/toc",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning",
      "economics"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "Theory of Constraints",
      "TOC",
      "DBR",
      "制約理論"
    ]
  },
  "related": [
    {
      "id": "term-048",
      "role": "companion",
      "reason": "後工程の必要量に合わせる際、制約工程を追い越して作りすぎないようにできます。"
    },
    {
      "id": "term-049",
      "role": "companion",
      "reason": "負荷をならしても残る不足を見て、どの工程が全体を制限しているか調べられます。"
    },
    {
      "id": "term-098",
      "role": "companion",
      "reason": "似た作業をまとめた後、どこに制約が残ったかを工程全体で見られます。"
    }
  ],
  "quiz": {
    "question": "後工程がボトルネックなのに前工程を速めました。TOCでは何を優先しますか。",
    "choices": [
      "前工程だけをさらに増速する",
      "制約工程の能力を活かし、前工程をそれに合わせる",
      "すべての工程の在庫を無条件に増やす"
    ],
    "answerIndex": 1,
    "explanation": "全体の産出を制限している工程に注目し、局所的な効率だけを追いません。"
  }
};
