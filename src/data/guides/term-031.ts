export default {
  "id": "term-031",
  "title": "TMS",
  "category": "production",
  "summary": "TMSを、輸配送計画、配車最適化、物流DX、物流2024年問題への対応の観点から整理します。",
  "domainId": "logistics",
  "registeredOn": null,
  "href": "/guides/engineer/tms",
  "index": {
    "field": "production",
    "theme": "logistics",
    "secondary": [],
    "themeTags": [
      "logistics",
      "digital"
    ],
    "processTags": [
      "ship"
    ],
    "tier": "extended",
    "level": "入門",
    "aliases": [
      "輸配送管理システム",
      "TMS"
    ]
  },
  "related": [
    {
      "id": "term-030",
      "role": "companion",
      "reason": "倉庫で出荷できる荷物と、配車した車に積める荷物を照合できます。"
    },
    {
      "id": "term-033",
      "role": "companion",
      "reason": "荷物をまとめる単位が定まると、車両ごとの積載数や配送計画が立てやすくなります。"
    },
    {
      "id": "term-061",
      "role": "companion",
      "reason": "積み込んだ現物を識別できれば、計画と実積載の違いを調べられます。"
    },
    {
      "id": "term-035",
      "role": "companion",
      "reason": "配車の記録から荷待ちや積載の制約を見つけ、輸送能力を取り戻す案を考えられます。"
    }
  ],
  "quiz": {
    "question": "TMSで直接扱う作業はどれですか。",
    "choices": [
      "部品図面の管理",
      "車両割り当てや配送計画",
      "倉庫の棚のピッキングだけ"
    ],
    "answerIndex": 1,
    "explanation": "TMSは荷物をどの車両で、どの経路・時間帯に運ぶかを支えます。"
  }
};
