export default {
  "id": "picking-methods",
  "title": "摘み取り方式と種まき方式（ピッキング）",
  "href": "/guides/engineer/picking-methods",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": [
    "production"
  ],
  "registeredOn": "2026-12-26",
  "number": 222,
  "summary": "ピッキングの摘み取り方式（シングルピッキング）は注文ごとに棚を回って集める方法、種まき方式（トータルピッキング）は複数注文分をまとめて取り出し後で仕分ける方法です。",
  "unified_group": "倉庫・荷役・マテハン",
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
      "Order Picking vs Batch Picking"
    ]
  },
  "related": [
    {
      "id": "term-030",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-028",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "摘み取り方式は注文数が少なく品目数が多い場合に適し、仕分けスペースが不要でリードタイムが短い。",
      "種まき方式は同じ商品が多数の注文に含まれる場合に歩行距離を大きく減らせるが、仕分け作業とスペースが必要になる。",
      "出荷波動やSKU特性に応じて両方式を使い分ける（またはマルチオーダーピッキングを採用する）のが実務的。"
    ],
    "dialogue": {
      "kyu": "倉庫のピッキングは、どの現場でも摘み取り方式にしておけば間違いないキュ？",
      "ai": "注文数と品目数のバランス次第ピヨ！同じ商品を何十件ものお店へ配るなら、まとめて取ってから仕分ける種まき方式のほうが、倉庫内を歩き回るムダをぐっと減らせるピヨ。"
    },
    "birdEyeTakeaway": "摘み取り方式は多品種・少注文向け、種まき方式は共通品目が多い多注文向けで、歩行距離と仕分け工数のバランスで選ぶ。",
    "certifications": [
      {
        "certId": "biz-career-production"
      },
      {
        "certId": "sme-consultant"
      }
    ]
  },
  "quiz": {
    "question": "倉庫ピッキングにおける「種まき方式（トータルピッキング）」が特に適している出荷特性はどれか？",
    "choices": [
      "同一商品が多数の出荷先へ共通して注文されるため、まとめて取り出してから仕分けると歩行距離を減らせる場合",
      "出荷先ごとにまったく異なる特注品が一点ずつ注文され、仕分けスペースも確保できない場合",
      "すべての商品を顧客が直接倉庫へ取りに来るため、倉庫側の仕分けが不要な場合"
    ],
    "explanation": "種まき方式は複数注文分を一括採取して仕分けるため、共通品目が多い大量出荷で歩行ロスを大幅に削減できます。",
    "answerIndex": 0
  }
};
