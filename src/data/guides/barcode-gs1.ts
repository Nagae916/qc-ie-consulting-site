export default {
  "id": "barcode-gs1",
  "title": "バーコード規格（JAN・GS1-128）",
  "href": "/guides/engineer/barcode-gs1",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": [],
  "registeredOn": "2026-12-27",
  "number": 240,
  "summary": "バーコード規格は商品や物流単位を光学的に自動認識するための標準コード体系であり、小売向けのJANコード（GTIN）や、ロット番号・有効期限まで表現できる物流向けのGS1-128が代表例です。",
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
      "Barcode Standards (JAN / GS1-128)"
    ]
  },
  "related": [
    {
      "id": "term-061",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-060",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-038",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-030",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "JANコードは「どの商品か」を識別するのに対し、GS1-128はアプリケーション識別子（AI）を用いて製造日・消費期限・ロット番号・数量まで1本に格納できる。",
      "RFIDに比べてラベル単価が圧倒的に安く導入障壁が低いため、入出荷検品や先入先出（FIFO）の現場基盤として広く普及している。",
      "取引先と共通のGS1標準を採用することで、自社倉庫だけでなくサプライチェーン全体での誤出荷防止とトレーサビリティ向上につながる。"
    ],
    "dialogue": {
      "kyu": "お店の商品についているJANコードと、工場や倉庫の段ボールに貼るGS1-128って何が違うキュ？",
      "ai": "JANコードは『何の商品か』を示す番号だけど、GS1-128はそこに『ロット番号や賞味期限、入数』までまとめて入れられるピヨ。だから倉庫の先入先出やトレーサビリティに大活躍するピヨ。"
    },
    "birdEyeTakeaway": "JANやGS1-128などの標準バーコードは、低コストで正確な自動認識を実現し、倉庫検品・期限管理・トレーサビリティを支える土台。",
    "certifications": [
      {
        "certId": "biz-career-production"
      },
      {
        "certId": "it-passport"
      }
    ]
  },
  "quiz": {
    "question": "物流現場で使われるGS1-128コードが、一般的なJANコードと比べて優れている点として最も適切なものはどれか？",
    "choices": [
      "商品識別コードに加え、ロット番号・有効期限・数量などの属性情報もまとめて表現できる",
      "段ボール箱を開封せずに離れた場所から電波で百個同時に一括読み取りできる",
      "印刷コストが不要で、商品そのものにバーコードを付けずに識別できる"
    ],
    "explanation": "GS1-128はアプリケーション識別子（AI）により、商品コードだけでなくロット番号・期限・数量などの物流情報を1つのバーコードに格納できます。",
    "answerIndex": 0
  }
};
