export default {
  "id": "postponement",
  "title": "延期と投機（ポストポーンメント）",
  "href": "/guides/engineer/postponement",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": [],
  "registeredOn": "2026-12-27",
  "number": 242,
  "summary": "延期（ポストポーンメント）は製品の最終仕様確定や拠点配分を需要が判明する直前まで遅らせて在庫リスクを抑える戦略であり、見込みで先行生産・配置する投機（スペキュレーション）と対をなします。",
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
      "Postponement vs Speculation"
    ]
  },
  "related": [
    {
      "id": "term-022",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "assemble-to-order",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "modular-design",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-024",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "共通部品・半製品の状態で在庫を持ち、受注後に国別電源や塗装・ラベルを仕上げる「生産延期」は、多品種化による欠品と過剰在庫を同時に減らせる。",
      "各地域倉庫へ事前に分散配置せず中央拠点に集約し、注文を受けてから発送する「物流延期」は安全在庫の圧縮に効果的。",
      "一方、即納が求められる定番品や大量生産の規模の経済が効く領域では投機が有利なため、デカップリングポイントで両者を組み合わせる。"
    ],
    "dialogue": {
      "kyu": "需要が読めないなら、全部の製品を注文が来てから一から作る延期戦略にすれば完璧じゃないかキュ？",
      "ai": "全部を遅らせると今度は納期が長くなりすぎてお客さんを待たせてしまうピヨ。共通モジュールまでは『投機』で見込み生産し、最終仕上げや出荷先だけを『延期』する組み合わせがSCMの腕の見せ所ピヨ。"
    },
    "birdEyeTakeaway": "延期と投機は「在庫リスク低減」と「即納・規模の経済」のバランスをとるSCM設計軸であり、モジュラー設計やATOと直結する。",
    "certifications": [
      {
        "certId": "sme-consultant"
      }
    ]
  },
  "quiz": {
    "question": "SCMにおける「延期（ポストポーンメント）」戦略の具体例として、最も適切なものはどれか？",
    "choices": [
      "需要予測だけをもとに全バリエーションの完成品を年初に一括製造し、全国倉庫へ分散保管する",
      "共通本体までは見込みで生産しておき、受注確定後に言語ラベルや最終オプションを組み付けて出荷する",
      "顧客からの注文を受けても工場の都合が整うまで出荷手続きを無期限に先延ばしにする"
    ],
    "explanation": "共通仕様までを見込み生産し、個別仕様の確定を受注直前まで遅らせる手法が代表的な生産延期（ポストポーンメント）です。",
    "answerIndex": 1
  }
};
