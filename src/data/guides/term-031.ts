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
  "supplement": {
    "dialogue": {
      "kyu": "配車計画はベテラン担当者の経験と勘が一番速くて確実なんじゃないキュ？",
      "ai": "熟練者の勘は頼もしいけれど、ドライバー不足や時間制約が厳しくなるなかでは属人化がリスクになるピヨ。積載率・配送ルート・運賃・動態を一元管理して輸配送を最適化するのがTMSピヨ。"
    },
    "birdEyeTakeaway": "TMS（輸配送管理システム）は配車計画・ルート最適化・運行進捗・運賃精算を統合管理し、積載効率の向上と輸送コスト・待機時間の削減を図るシステム。",
    "practicalPoints": [
      "車両サイズ・納品時間指定・ドライバーの拘束時間制約を条件として組み込み、無理のない配車計画を立てる。",
      "WMSの出荷確定データと連携させ、積載率の可視化や帰り便・共同配送の機会を見つける。",
      "運行実績や待機時間データを蓄積し、荷待ち改善や運賃交渉の客観的根拠として活用する。"
    ]
  },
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
