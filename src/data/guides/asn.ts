export default {
  "id": "asn",
  "title": "事前出荷明細（ASN）",
  "href": "/guides/engineer/asn",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": [],
  "registeredOn": "2026-12-27",
  "number": 241,
  "summary": "事前出荷明細（ASN）は、出荷元から入荷先へ「いつ・どの商品が・どの梱包単位で・何個届くか」を貨物の到着前にEDI等で電子送信する仕組みであり、入荷検品の省力化と待機時間削減を実現します。",
  "unified_group": "調達・購買・SCM計画",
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
      "Advance Ship Notice"
    ]
  },
  "related": [
    {
      "id": "term-060",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-030",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "barcode-gs1",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-023",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "現物が届く前にWMSへ入荷予定データを取り込めるため、トラック到着後の検品・棚入れ・人員配置を事前に段取りできる。",
      "パレットやケースに貼られたSSCC（出荷梱包シリアル番号）バーコードをスキャンするだけで一括検品（検品レス・ノー検品）が可能になる。",
      "出荷元でのデータ精度とバーコード貼付品質が前提となるため、取引先との標準化と信頼構築が導入成功の鍵を握る。"
    ],
    "dialogue": {
      "kyu": "トラックが着いてから伝票を見て数えればいいのに、わざわざ事前にASNデータを送るメリットは何キュ？",
      "ai": "荷物が着く前に中身と量がわかれば、倉庫の受け入れ準備と一括検品ができるからピヨ！ケースのラベルをピッと読むだけで検品が終わるから、トラックの荷待ち時間や人手不足の解消に直結するピヨ。"
    },
    "birdEyeTakeaway": "ASNは現物に先立って正確な出荷明細を電子共有することで、入荷検品の抜本的な省力化と荷待ち時間削減を実現する物流情報基盤。",
    "certifications": [
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "事前出荷明細（ASN）をWMSやバーコードと連携して導入する最大のメリットとして、最も適切なものはどれか？",
    "choices": [
      "貨物が到着する前に正確な明細を把握でき、梱包単位での一括検品や荷受け作業の大幅な省力化ができる",
      "すべての出荷貨物の輸送距離を物理的に半分へ短縮できる",
      "取引先との契約書や請求書をすべて紙の郵送へ切り替えることができる"
    ],
    "explanation": "ASNにより事前に入荷予定をWMSへ取り込み、梱包ラベルの読み取りで迅速な検品・棚入れが可能になります。",
    "answerIndex": 0
  }
};
