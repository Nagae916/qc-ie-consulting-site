export default {
  "id": "conformance-quality",
  "title": "適合品質",
  "href": "/guides/engineer/conformance-quality",
  "category": "quality",
  "domainId": "design-qa",
  "summary": "設計図という「お手本」どおりに、ブレなく正確に作れているかを表す製造現場の成績表。",
  "registeredOn": "2026-12-03",
  "number": 103,
  "unified_group": "品質概念・企画設計（QFD/VE/DR）",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "design"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Conformance Quality"
    ]
  },
  "related": [
    {
      "id": "term-003",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "target-quality",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "term-002",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-005",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "適合品質",
    "english": "Conformance Quality",
    "formalDefinition": "製品やサービスが、あらかじめ定められた設計図面や仕様・規格（設計品質）にどれだけ忠実に一致して作られているかを示す品質の側面。「できばえの品質」とも呼ばれる。",
    "definitionSource": "JIS Q 9000:2015（品質マネジメントシステム―基本及び用語）／日本品質管理学会（JSQC）",
    "plainSummary": "設計図という「お手本」どおりに、ブレなく正確に作れているかを表す製造現場の成績表。",
    "certifications": [
      { "certId": "qc-kentei" },
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "conformance-quality-concept",
      "lead": "設計品質と適合品質の2ステップ関係"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "設計品質",
            "href": "/guides/engineer/qfd#design-quality"
          },
          {
            "label": "ねらいの品質",
            "href": "/guides/engineer/target-quality"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "要求品質",
            "href": "/guides/engineer/qfd#required-quality"
          },
          {
            "label": "品質特性",
            "href": "/guides/engineer/qfd#qfd-example-title"
          },
          {
            "label": "できばえの品質",
            "href": "/guides/engineer/realized-quality"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "品質機能展開（QFD）",
            "href": "/guides/engineer/qfd"
          },
          {
            "label": "工程能力",
            "href": "/guides/engineer/process-capability"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：図面どおりに100%作れば、お客様は必ず満足するのか？",
        "cueQuestion": "工場で図面どおりに100%ピッタリ作って適合品質を完璧にすれば、お客様は絶対に喜んでくれるはずキュ！",
        "questionConclusion": "図面どおりでも顧客ニーズとズレていれば売れない",
        "aiAnswer": "そこが「適合品質」だけで考えてはいけない落とし穴ピヨ！\nいくら図面どおりに100%完璧に作っても、そもそもその設計（設計品質・ねらいの品質）がお客様の欲しいものとズレていたら「きれいに作られた要らないモノ」になってしまうピヨね。\n顧客要求を設計仕様へ正しく翻訳する品質機能展開（QFD）と、図面どおりに作る適合品質の両輪が揃って初めて価値になるピヨよ。",
        "points": [
          "設計品質と適合品質の分離：何を作るか（設計品質・ねらい）と、図面どおり作れたか（適合品質・できばえ）を切り分けて管理する。",
          "QFDによる上流連携：顧客要求を品質特性へ落とし込む仕組み（QFD）があってこそ、現場の適合品質が顧客満足につながる。"
        ],
        "questionFigure": {
          "asset": "conformance-quality-q1",
          "alt": "図面どおり100%なら完璧？"
        },
        "answerFigure": {
          "asset": "conformance-quality-a1",
          "alt": "設計とニーズが不一致！　適合品質100%でも設計品質がズレれば顧客は不満"
        }
      },
      {
        "perspective": "視点2：規格内に入っていれば、ギリギリでも問題ないのか？",
        "cueQuestion": "適合品質って「規格の上限と下限の内側に入っていれば合格」だから、多少中心からズレていても合格品なら全部同じキュ？",
        "questionConclusion": "規格ギリギリは少しの変動で不良に転落する",
        "aiAnswer": "検査では「合格」でも、規格の端に張り付いた工程はほんの少し温度や材料が変わっただけで一気に不良品を量産してしまうピヨ。\nさらに部品どうしを組み合わせたとき、ギリギリ合格品ばかり集まるとガタつきや故障の原因にもなるピヨね。\n適合品質を高める本当の目的は、ただ規格内に入れることではなく「目標値の中心にピタッと揃えてバラつきを小さくすること」ピヨよ。",
        "points": [
          "バラつき低減が本質：合否の境界ギリギリを狙うのではなく、目標値を中心にバラつきを小さく抑える。",
          "工程能力での評価：適合品質の安定度は、工程能力指数（Cp・Cpk）で定量的に把握する。"
        ],
        "questionFigure": {
          "asset": "conformance-quality-q2",
          "alt": "規格内ならギリギリでもOK？"
        },
        "answerFigure": {
          "asset": "conformance-quality-a2",
          "alt": "中心に細く揃えるのが理想！　規格内ギリギリではなく目標中心への収束を目指す"
        }
      }
    ],
    "quizzes": [
      {
        "question": "適合品質の説明として最も適切なものはどれか？",
        "choices": [
          "市場調査をもとに製品の新機能やデザインを企画する水準",
          "設計図面や仕様・規格どおりに製品が作られている度合い",
          "販売後のアフターサービスやコールセンターの応答速度"
        ],
        "answerIndex": 1,
        "explanation": "適合品質は「定められた設計仕様・規格にどれだけ忠実に一致して作られているか」を表す概念です。Aは設計品質（ねらいの品質）にあたります。"
      },
      {
        "question": "適合品質が極めて高いにもかかわらず、市場で顧客から不満が出る主な原因はどれか？",
        "choices": [
          "設計品質（ねらいの品質）が顧客の本当のニーズとズレているため",
          "製造工程のバラつきが小さく、目標値の中心に揃いすぎているため",
          "検査基準が厳格で、不良品の流出を完全に防いでいるため"
        ],
        "answerIndex": 0,
        "explanation": "どれほど図面どおりに正確に作っても（適合品質が高くても）、元の設計仕様が顧客要求と合っていなければ顧客満足は得られません。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-003",
        "target-quality"
      ],
      "extensions": [
        "term-002",
        "term-005",
        "realized-quality",
        "term-004"
      ]
    }
  }
};
