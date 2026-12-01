export default {
  "id": "term-082",
  "title": "エネルギー原単位",
  "category": "csr",
  "summary": "エネルギー原単位を、生産量当たりのエネルギー消費、省エネ改善、脱炭素KPIの観点から整理します。",
  "domainId": "csr",
  "registeredOn": null,
  "href": "/guides/engineer/energy-intensity",
  "index": {
    "field": "production",
    "theme": "economics",
    "secondary": [
      "data"
    ],
    "themeTags": [
      "sustainability",
      "economics",
      "methods"
    ],
    "processTags": [
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-081",
      "role": "companion",
      "reason": "ライフサイクルのどこでエネルギーを使っているかを、生産量などの単位にそろえて見られます。"
    },
    {
      "id": "term-083",
      "role": "companion",
      "reason": "エネルギー使用量の改善を排出削減に換算するとき、使用量と排出係数を分けられます。"
    },
    {
      "id": "term-099",
      "role": "companion",
      "reason": "生産量・電力・設備能力の制約を置き、原単位改善につながる案を比較できます。"
    }
  ],
  "quiz": {
    "question": "800 kWhで400個を作ったとき、製品1個当たりのエネルギー原単位は？",
    "choices": [
      "0.5 kWh/個",
      "2 kWh/個",
      "800 kWh/個"
    ],
    "answerIndex": 1,
    "explanation": "使ったエネルギーを、同じ範囲で数えた製品数量で割ります。"
  }
};
