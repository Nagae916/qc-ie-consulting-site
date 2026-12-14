export default {
  "id": "make-to-order",
  "title": "受注生産（MTO）",
  "href": "/guides/engineer/make-to-order",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": ["logistics"],
  "summary": "注文が入ってから作り始めるため、完成品の売れ残りゼロ＆カスタム対応に強い「注文制作スタイル」。",
  "registeredOn": "2026-12-03",
  "number": 154,
  "unified_group": "生産方式・トヨタ生産方式（TPS）",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning"
    ],
    "processTags": [
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Make to Order"
    ]
  },
  "related": [
    {
      "id": "term-006",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "make-to-stock",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "assemble-to-order",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-022",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "受注生産（MTO）",
    "english": "Make to Order",
    "formalDefinition": "顧客から具体的な注文（数量・仕様・納期）を受けてから製造を開始し、完成品を納入する生産方式。完成品在庫を持たないため売れ残りリスクが小さい一方、受注から納入までのリードタイムが長くなりやすい。",
    "definitionSource": "JIS Z 8141（生産管理用語）／中小企業診断士・ビジネスキャリア検定標準テキスト",
    "plainSummary": "注文が入ってから作り始めるため、完成品の売れ残りゼロ＆カスタム対応に強い「注文制作スタイル」。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "sme-consultant" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "make-to-order-concept",
      "lead": "4つの生産方式（MTS／ATO／MTO／ETO）とデカップリングポイント比較"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "生産計画",
            "href": "/guides/engineer/production-planning"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "見込生産（MTS）",
            "href": "/guides/engineer/make-to-stock"
          },
          {
            "label": "受注組立生産（ATO）",
            "href": "/guides/engineer/assemble-to-order"
          },
          {
            "label": "デカップリングポイント",
            "href": "/guides/engineer/decoupling-point"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "個別生産・ロット生産・連続生産（準備中）"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：受注生産なら「売れ残りゼロ」だから、工場はいつでも平和なのか？",
        "cueQuestion": "受注生産は注文が来てから作るんだから、売れ残りの在庫リスクがなくて工場の運営もラクチンキュ？",
        "questionConclusion": "注文の波がそのまま工場の負荷変動に直撃する",
        "aiAnswer": "完成品在庫がない代わりに、注文の「多い時期・少ない時期の波」をクッションなしで工場がモロに受けるピヨ！\n注文が殺到すれば納期遅れや残業パンクが起き、逆に注文が途切れれば設備も人も手待ち（稼働率低下）になってしまうピヨね。\nだから受注生産では、生産能力の柔軟な調整と、リードタイム短縮（段取短縮など）が勝負の分かれ目ピヨよ。",
        "points": [
          "負荷変動への備え：在庫というクッションがないため、繁忙期・閑散期の人員・外注・日程調整が不可欠になる。",
          "納期遵守とリードタイム短縮：注文後の製造時間がそのまま顧客の待ち時間になるため、工程のムダや段取時間を徹底的に縮める。"
        ],
        "questionFigure": {
          "asset": "make-to-order-q1",
          "alt": "在庫ゼロなら経営も安定？"
        },
        "answerFigure": {
          "asset": "make-to-order-a1",
          "alt": "負荷の波がモロに直撃！　在庫リスクが減る代わりに負荷変動と納期管理が重くなる"
        }
      },
      {
        "perspective": "視点2：受注生産でも「材料・部品」まで注文後に毎回買いに行けばいいのか？",
        "cueQuestion": "せっかくの受注生産なんだから、材料や共通ネジも一切在庫を持たず、注文が来てから毎回発注すれば完璧キュ！",
        "questionConclusion": "長納期部材まで受注後手配にすると失注する",
        "aiAnswer": "注文が来てから「半導体や特殊鋼の入荷を30日待ちます」と言っていたら、お客様は待ちきれずに他社へ逃げてしまうピヨ！\n実際には、どの製品にも使う共通材料や長納期部品だけ先に手配しておき、注文が来たらすぐ加工に入れるように設計するのが現場の知恵ピヨね。\nさらに組立手前まで共通部品を揃えておけば、次に学ぶ「受注組立生産（ATO）」へと進化させられるピヨよ。",
        "points": [
          "部品レベルの見極め：完成品は受注生産でも、汎用材料や長納期部品は安全在庫を持ってリードタイムを短縮する。",
          "ETO・ATOとの境界意識：設計から特注ならETO、共通部品の組合せで即応するならATOと、顧客の待ち時間許容度で設計する。"
        ],
        "questionFigure": {
          "asset": "make-to-order-q2",
          "alt": "材料も全部あと買い？"
        },
        "answerFigure": {
          "asset": "make-to-order-a2",
          "alt": "長納期部材だけ先に確保！　共通・長納期部材の事前確保で受注後納期を圧縮する"
        }
      }
    ],
    "quizzes": [
      {
        "question": "受注生産（MTO）を導入した工場で特に重要になる管理課題はどれか？",
        "choices": [
          "完成品の売れ残りによる長期保管コストの削減",
          "受注の波による負荷変動の調整と、製造リードタイムの短縮",
          "大量見込生産による1ロットあたりの極端な単価引き下げ"
        ],
        "answerIndex": 1,
        "explanation": "受注生産では完成品在庫リスクが小さい反面、受注変動がそのまま工場の稼働負荷に直結し、製造期間がそのまま納期になるため、負荷調整とリードタイム短縮が最重要課題です。"
      },
      {
        "question": "受注生産（MTO）が最も適している製品・サービスの例はどれか？",
        "choices": [
          "スーパーで毎日大量に売れる定番のペットボトル飲料",
          "顧客ごとに寸法や仕様が異なる産業機械やオーダーメイド製品",
          "季節を問わず常に一定数売れる標準規格のコピー用紙"
        ],
        "answerIndex": 1,
        "explanation": "顧客ごとに仕様が異なる高単価品・特注品は、見込みで作ると売れ残りリスクが高いため受注生産（MTO）が適しています。AとCは見込生産（MTS）向きです。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-006"
      ],
      "extensions": [
        "make-to-stock",
        "assemble-to-order",
        "term-022"
      ]
    }
  }
};
