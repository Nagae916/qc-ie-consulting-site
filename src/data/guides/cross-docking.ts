export default {
  "id": "cross-docking",
  "title": "クロスドッキング",
  "href": "/guides/engineer/cross-docking",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 225,
  "summary": "クロスドッキングは、入荷ドックへ届いた商品を倉庫棚へ格納（保管）せず、そのまま仕分けエリアを通過させて出荷ドックのトラックへ積み替える高速物流オペレーションです。",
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
      "Cross-Docking"
    ]
  },
  "related": [
    {
      "id": "dc-vs-tc",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-023",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-020",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "入庫・棚入れ・ピッキングの3工程を丸ごと省けるため、荷役コストと倉庫内滞留時間を大幅に圧縮できる。",
      "成功の鍵は、事前出荷情報（ASN）とバーコード／RFID連携により、入荷前に仕分け先を確定しておくこと。",
      "複数の仕入先から届く荷物を店舗別へ素早く組み替えるTC拠点の中核オペレーションとして機能する。"
    ],
    "dialogue": {
      "kyu": "届いた荷物を一度棚にしまってから出荷準備するのと、クロスドッキングは何が違うんだキュ？",
      "ai": "クロスドッキングは棚にしまう手間をまるっと省いて、入荷口から出荷口へ直行させるピヨ！事前に出荷データ（ASN）を連携しておくことで、待ち時間と保管コストを一気に削れるピヨ。"
    },
    "birdEyeTakeaway": "クロスドッキングは棚入れと保管を省き入荷から出荷へ直結させる手法で、事前データ連携（ASN）が円滑運用の鍵。",
    "certifications": [
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "クロスドッキングを円滑に機能させるために特に重要な情報連携として、最も適切なものはどれか？",
    "choices": [
      "入荷前に事前出荷情報（ASN）や仕分け先データを共有し、到着と同時に滞りなく積み替えられるようにする",
      "トラックが到着してから手書き伝票を開封し、数日間倉庫の棚へ仮保管してから仕分ける",
      "仕入先と配送先のスケジュールをまったく合わせず、各自の都合だけで搬入・搬出を行う"
    ],
    "explanation": "クロスドッキングでは入荷と出荷のタイミング同期とASN等の事前データ連携が不可欠です。",
    "answerIndex": 0
  }
};
