export default {
  "id": "simpsons-paradox",
  "title": "シンプソンのパラドックスと擬似相関",
  "href": "/guides/engineer/simpsons-paradox",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [],
  "registeredOn": "2026-12-22",
  "number": 397,
  "summary": "シンプソンのパラドックスと擬似相関は、全体集計と層別集計で大小関係が逆転したり、隠れた第3の要因（交絡因子）のせいで無関係な2変数に相関があるように見えたりする統計上の落とし穴的現象です。",
  "unified_group": "記述統計・QC七つ道具",
  "index": {
    "field": "data",
    "theme": "methods",
    "secondary": [],
    "themeTags": [
      "methods"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Simpson's Paradox & Spurious Correlation"
    ]
  },
  "related": [
    {
      "id": "scatter-diagram",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "stratification",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-090",
      "role": "next",
      "reason": "発展"
    }
  ],
  "body": {
    "practicalPoints": [
      "シンプソンのパラドックスは、グループごとの構成比の偏りによって全体集計の傾向が逆転する現象。",
      "擬似相関は、気温がアイスの売上と水難事故の両方を増やすように、共通の原因（交絡因子）が引き起こす見かけの相関。",
      "集計表の数字だけで結論づけず、交絡因子を想定して層別分析を行うことが不可欠。"
    ],
    "dialogue": {
      "kyu": "全体データでA案の勝率が高いなら、どの層で見てもA案が優れているはずだキュ！",
      "ai": "全体の集計値だけでは不十分で、条件ごとの構成比の偏りをあわせて確認する必要があるピヨ！層別すると全グループでB案のほうが高いという逆転現象が起きることがあるピヨ。"
    },
    "birdEyeTakeaway": "全体集計の傾向が層別で逆転したり交絡因子で見かけの相関が出たりするため、常に第3の要因と層別結果を確認する。",
    "certifications": [
      {
        "certId": "toukei-2"
      },
      {
        "certId": "ds-expert"
      }
    ]
  },
  "quiz": {
    "question": "擬似相関やシンプソンのパラドックスによる誤判断を防ぐための分析姿勢として、最も適切なものはどれか？",
    "choices": [
      "全体集計や相関係数だけで結論づけず、背景にある交絡因子を想定して層別で確認する",
      "サンプル数が多ければ交絡因子の影響は自動的に消えるため、全体平均だけを見る",
      "層別した結果と全体結果が食い違った場合は、常に全体結果のみを正しいとみなす"
    ],
    "explanation": "交絡因子の存在を疑い、適切な軸で層別比較を行うことが誤った因果推論を防ぐ基本です。",
    "answerIndex": 0
  }
};
