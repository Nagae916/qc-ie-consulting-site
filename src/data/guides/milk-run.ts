export default {
  "id": "milk-run",
  "title": "ミルクラン（巡回集荷）",
  "href": "/guides/engineer/milk-run",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 226,
  "summary": "ミルクラン（巡回集荷）は、買い手（メーカー側）が手配したトラックが複数のサプライヤーを順番に巡回して部品を集荷する、高積載・小ロット多頻度調達方式です。",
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
      "Milk Run"
    ]
  },
  "related": [
    {
      "id": "term-048",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "joint-delivery",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-035",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "各サプライヤーが個別に少量トラックを仕立てるムダをなくし、積載率向上と工場構内のトラック渋滞解消を同時に実現する。",
      "買い手側が輸送ルートと時刻表を主導管理するため、納入リードタイムの安定化と工場内在庫の圧縮につながる。",
      "集荷ルート上の遅延が後続拠点へ連鎖しやすいため、荷姿の標準化と受け渡し時間の厳守が運用成功の鍵。"
    ],
    "dialogue": {
      "kyu": "部品メーカーそれぞれが自社トラックで運んでくれるほうが、うちで手配する手間が省けて楽じゃないキュ？",
      "ai": "それぞれが半分スカスカのトラックで来ると、輸送費は部品代に上乗せされるし荷受け口も大渋滞になるピヨ！ミルクランで1台のトラックがまとめて巡回集荷すれば、積載率も納期精度もぐんと上がるピヨ。"
    },
    "birdEyeTakeaway": "ミルクランは買い手主導の巡回集荷で小口納入を束ね、積載率向上・輸送費削減・荷受け渋滞解消・在庫圧縮を同時に実現する。",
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
    "question": "調達物流でミルクラン（巡回集荷）を導入する主なメリットとして、最も適切なものはどれか？",
    "choices": [
      "複数サプライヤーの小口貨物を一台のトラックで巡回集荷し、積載率向上と荷受け口の渋滞解消を図れる",
      "サプライヤーごとに専用トラックを増車し、毎日同じ時刻に荷受け口へ一斉集中させられる",
      "部品の納入頻度を年一回に減らし、工場の倉庫を満杯にできる"
    ],
    "explanation": "ミルクランは複数仕入先を巡回して混載集荷することで、小ロット多頻度納入と高積載率を両立します。",
    "answerIndex": 0
  }
};
