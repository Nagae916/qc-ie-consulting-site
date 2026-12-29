export default {
  "id": "term-028",
  "title": "SKU管理",
  "category": "production",
  "summary": "SKU管理を、品目数増加、在庫精度、物流作業負荷、品揃え最適化の観点から整理します。",
  "domainId": "logistics",
  "secondaryDomains": ["production"],
  "registeredOn": null,
  "href": "/guides/engineer/sku-management",
  "index": {
    "field": "production",
    "theme": "supply",
    "secondary": [],
    "themeTags": [
      "logistics",
      "digital"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "tier": "extended",
    "level": "入門",
    "aliases": [
      "Stock Keeping Unit"
    ]
  },
  "related": [
    {
      "id": "term-025",
      "role": "companion",
      "reason": "全体の回転率だけでは隠れる過剰在庫を、管理単位ごとに見つけられます。"
    },
    {
      "id": "term-027",
      "role": "companion",
      "reason": "どの単位で分類するかをそろえると、重点品目の選び方を再現できます。"
    },
    {
      "id": "term-029",
      "role": "companion",
      "reason": "供給側へ共有する品目コードと在庫の粒度を合わせる必要が分かります。"
    },
    {
      "id": "term-030",
      "role": "companion",
      "reason": "サイズなどを区別する品目コードを、倉庫での残数や保管場所の管理に使えます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "同じ商品名なら、色やサイズが違ってもまとめて1つの在庫として管理すれば楽じゃないキュ？",
      "ai": "まとめて管理すると、人気サイズだけ欠品して不人気色が余っている状態に気づけなくなるピヨ。最小の管理単位であるSKUごとに在庫と動きを追うことで、的確な補充と品揃えができるピヨ。"
    },
    "birdEyeTakeaway": "SKU管理はサイズ・色・仕様・入数などの最小在庫管理単位ごとに需要と在庫を把握し、欠品防止と品目肥大化の抑制を両立する管理手法。",
    "practicalPoints": [
      "SKUコードの採番ルールとマスタ登録・廃止の運用を統一し、重複登録や表記ゆれを防ぐ。",
      "SKU数が増えるほど安全在庫や管理工数が膨らむため、売上寄与や粗利の低いSKUを定期的に棚卸しして統廃合する。",
      "出荷頻度と売上構成比でSKUを層別し、ロケーション配置や補充方式にメリハリをつける。"
    ]
  },
  "quiz": {
    "question": "同じ型でもサイズごとの在庫を管理したい場合、どう区別しますか。",
    "choices": [
      "全サイズを一つの在庫数にまとめる",
      "サイズごとに別のSKUとして記録する",
      "メーカー名だけを記録する"
    ],
    "answerIndex": 1,
    "explanation": "SKUは在庫の管理単位なので、補充や販売を区別する粒度で持ちます。"
  }
};
