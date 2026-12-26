export default {
  "id": "cold-chain",
  "title": "コールドチェーン（低温物流）",
  "href": "/guides/engineer/cold-chain",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": [
    "csr"
  ],
  "registeredOn": "2026-12-26",
  "number": 231,
  "summary": "コールドチェーン（低温物流）は、生鮮食品・冷凍食品・医薬品などを生産地から最終消費者の手元まで、途切れることなく適正な低温・冷蔵・冷凍温度帯に保って流通させる仕組みです。",
  "unified_group": "輸配送・物流DX・2024年問題",
  "index": {
    "field": "production",
    "theme": "logistics",
    "secondary": [],
    "themeTags": [
      "logistics"
    ],
    "processTags": [
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Cold Chain"
    ]
  },
  "related": [
    {
      "id": "term-038",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "quality-assurance-system",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-020",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "輸送中だけでなく、倉庫への搬入・荷役・仕分け・店舗陳列の「つなぎ目（ドックシェルター等）」での温度逸脱防止が最大の難所。",
      "IoT温度ロガーによる連続モニタリングと、医薬品GDPガイドラインや食品HACCPに沿ったトレーサビリティ管理が求められる。",
      "冷凍・冷蔵・定温の3温度帯管理や共同配送の工夫により、品質保持とエネルギー負荷低減を両立させる。"
    ],
    "dialogue": {
      "kyu": "冷凍トラックで運んで冷凍倉庫に入れれば、コールドチェーンの温度管理は完璧だよねキュ？",
      "ai": "いちばん温度が上がりやすいのは『トラックから倉庫へ積み替える一瞬の隙間』ピヨ！ドックシェルターや温度ロガーでつなぎ目まで切れ目なく管理してこそ本物のコールドチェーンピヨ。"
    },
    "birdEyeTakeaway": "コールドチェーンは生産から消費まで低温を途切れさせない流通網であり、荷役時のつなぎ目管理と連続温度記録が品質の要。",
    "certifications": [
      {
        "certId": "sme-consultant"
      }
    ]
  },
  "quiz": {
    "question": "コールドチェーン（低温物流）の品質保証において、特に注意して管理すべきポイントはどれか？",
    "choices": [
      "輸送中だけでなく積み替えや仕分けなど拠点間のつなぎ目も含め、温度ロガー等で途切れなく温度逸脱を防ぐ",
      "トラックの走行中だけ冷却装置を稼働させ、荷役作業中の温度上昇は記録しない",
      "冷凍品と常温品を温度仕切りのない同じ荷室へ混載し、配送時間だけで品質を判断する"
    ],
    "explanation": "コールドチェーンは1か所でも温度逸脱が起きると品質が損なわれるため、荷役のつなぎ目を含めた連続管理が不可欠です。",
    "answerIndex": 0
  }
};
