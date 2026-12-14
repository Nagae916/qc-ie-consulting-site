export default {
  "id": "voc",
  "title": "VOC（顧客の声）",
  "href": "/guides/engineer/voc",
  "category": "quality",
  "domainId": "customer-service",
  "secondaryDomains": ["design-qa"],
  "registeredOn": "2026-12-09",
  "number": 326,
  "summary": "お客さまが漏らす「ここが使いにくい」「こんな機能があったら助かるな」という生の声の宝庫。",
  "unified_group": "顧客価値・要求品質・UX企画",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "service"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Voice of Customer",
      "VOC"
    ]
  },
  "related": [
    {
      "id": "term-001",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "term-002",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-004",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "seven-tools-product-planning",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "VOC（顧客の声）",
    "english": "Voice of Customer",
    "formalDefinition": "アンケート、インタビュー、コールセンターへの問い合わせ、クレーム、レビュー、SNS投稿、営業日報など多様な接点から収集される顧客の生の意見・要望・不満・期待の総称、およびそれらを構造化して品質改善や商品企画へ活かす活動。",
    "definitionSource": "JIS Q 9025（QFD指針）・QC検定・中小企業診断士（企業経営理論・運営管理）に基づく。",
    "plainSummary": "お客さまが漏らす「ここが使いにくい」「こんな機能があったら助かるな」という生の声の宝庫。ただし「声そのまま」を鵜呑みにせず、裏にある本当の困りごと（要求品質）へ翻訳して設計へ渡すのがプロの腕の見せどころです。",
    "certifications": [
      { "certId": "qc-kentei" },
      { "certId": "sme-consultant" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "voc-concept",
      "lead": "VOC（顧客の声）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "顧客要求",
            "termId": "term-001"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "要求品質",
            "termId": "term-002"
          },
          {
            "label": "品質機能展開（QFD）",
            "termId": "term-004"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "商品企画七つ道具（P7）",
            "termId": "seven-tools-product-planning"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「お客さまが言った解決策」をそのまま作って失敗する罠",
        "cueQuestion": "お客さまから『もっと速い馬が欲しい！』とか『画面にボタンを10個追加して！』って言われたら、言われた通りにそのまま作れば大満足だよね？",
        "aiAnswer": "お客さまは『自分が何に困っているか』のプロだけれど、『どう設計すべきか』のプロではないんだ。たとえば『ボタンを10個足して』の裏には『今の操作が3回クリック必要で面倒』という本当の願いがある。VOCは『表面の要望』を一段掘って『本質的な要求』へ翻訳してから設計へつなぐんだよ。",
        "questionConclusion": "言葉通りの実装は本質を外す",
        "points": [
          "VOCには「具体的な解決策の指定」として語られる声が多いが、そのまま実装するのではなく背景にある困りごとや目的（要求品質）へ言い換えて捉えることが重要。",
          "1つのVOCに複数の要望が混ざっていることも多いため、「1文1要求」に分解し、親和図や要求品質展開表で体系化してから設計（QFD）へ渡す。"
        ],
        "questionFigure": {
          "asset": "voc-q1",
          "alt": "言われた通りに作ったのになんで！？"
        },
        "answerFigure": {
          "asset": "voc-a1",
          "alt": "言葉の裏にある『本当の困りごと』を翻訳！　生の声を要求品質へ翻訳する"
        }
      },
      {
        "perspective": "視点2：「声の大きい一部のお客さま」と「黙って去る大多数」のバイアス",
        "cueQuestion": "コールセンターに電話をくれるお客さまの声だけを集めて対応していれば、世の中のニーズは全部つかめたことになるよね？",
        "aiAnswer": "不満があってもわざわざ電話やメールをせず、黙って他社へ乗り換えてしまう『サイレント・マジョリティ』の方が圧倒的に多いんだ！だから問い合わせ窓口のVOCだけでなく、解約理由・行動ログ・現場観察・インタビューを組み合わせて、声にならない不満（潜在ニーズ）まで拾い上げる仕組みが大切だよ。",
        "questionConclusion": "声に出す顧客は氷山の一角",
        "points": [
          "問い合わせやクレームとして顕在化するVOCは全体のごく一部であり、大多数の不満客は声を上げずに静かに離脱する傾向がある。",
          "一部の声の大きい意見に引きずられないよう、問い合わせ・レビュー・行動ログ・現地観察など複数チャネルのVOCを統合し、影響度と頻度で優先順位をつける。"
        ],
        "questionFigure": {
          "asset": "voc-q2",
          "alt": "クレームが少ないからみんな満足してるはず！"
        },
        "answerFigure": {
          "asset": "voc-a2",
          "alt": "黙って去る顧客の声まで多角的に拾う！　複数チャネルで偏りを防ぐ"
        }
      }
    ],
    "quizzes": [
      {
        "question": "収集したVOC（顧客の声）を製品開発やサービス改善へ活かす際、最も重要な変換プロセスはどれか。",
        "choices": [
          "顧客の言葉をそのまま鵜呑みにして、要望されたボタンや機能を無条件にすべて追加する",
          "否定的なクレームや不満の声は社内の士気が下がるため、最初からすべて集計対象から除外する",
          "生の言葉の背景にある本質的な困りごとや目的（要求品質）へ翻訳・構造化してから設計特性へ展開する"
        ],
        "answerIndex": 2,
        "explanation": "顧客の言葉には解決策の思い込みや複数要求の混在が含まれるため、本質的な要求品質へ翻訳・整理してからQFDや設計へ落とし込むのが正攻法です。"
      },
      {
        "question": "コールセンターの問い合わせやクレームだけを集計してVOC分析を完結させた場合に生じやすい見落としはどれか。",
        "choices": [
          "収集データが多すぎて、すべての顧客の行動履歴が自動的に完全把握できてしまう",
          "不満を抱えながらも連絡せずに静かに他社へ乗り換えてしまう大多数の顧客ニーズを捉え損ねる",
          "競合他社の設計図面が問い合わせ窓口にすべて集まってしまう"
        ],
        "answerIndex": 1,
        "explanation": "声を上げる顧客は氷山の一角にすぎません。サイレント層の不満や潜在ニーズを捉えるため、行動ログやユーザー観察など複数チャネルの併用が不可欠です。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-001"
      ],
      "extensions": [
        "term-002",
        "term-004",
        "seven-tools-product-planning"
      ]
    }
  }
};
