export default {
  "id": "seven-tools-product-planning",
  "title": "商品企画七つ道具（P7）",
  "href": "/guides/engineer/seven-tools-product-planning",
  "category": "quality",
  "domainId": "customer-service",
  "secondaryDomains": ["design-qa"],
  "registeredOn": "2026-12-09",
  "number": 325,
  "summary": "「売れる新商品」を運任せにせず、お客さまの本音探しからアイデア出し、試作品の優劣チェックまでを7つの道具でつなぐ企画のフルコース。",
  "unified_group": "顧客価値・要求品質・UX企画",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms",
      "methods"
    ],
    "processTags": [
      "plan"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Seven Tools for Product Planning",
      "P7"
    ]
  },
  "related": [
    {
      "id": "market-in-vs-product-out",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "term-017",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-004",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "商品企画七つ道具（P7）",
    "english": "Seven Tools for Product Planning",
    "formalDefinition": "ヒットする新商品・新サービスを勘やセンス任せにせず、顧客ニーズの調査からアイデア発想、コンセプト評価、最適仕様の決定までを科学的に進めるための7つの企画手法体系（グループインタビュー、アンケート調査、ポジショニング分析、アイデア発想法、アイデア選択法、コンジョイント分析、品質表）。",
    "definitionSource": "神田範明『商品企画七つ道具』・QC検定（品質管理の周辺領域・新製品開発）に基づく。",
    "plainSummary": "「売れる新商品」を運任せにせず、お客さまの本音探しからアイデア出し、試作品の優劣チェックまでを7つの道具でつなぐ企画のフルコース。QC七つ道具が「不具合を直す道具」なら、P7は「ワクワクする新商品を創る道具」です。",
    "certifications": [
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "seven-tools-product-planning-concept",
      "lead": "商品企画七つ道具（P7）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "マーケットインとプロダクトアウト",
            "termId": "market-in-vs-product-out"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "コンジョイント分析",
            "termId": "conjoint-analysis"
          },
          {
            "label": "仮説検定",
            "termId": "term-017"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "品質機能展開（QFD）",
            "termId": "term-004"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「いきなりアンケートを配ればヒット商品が見つかる」の落とし穴",
        "cueQuestion": "新商品を作りたいから、まずは1000人にアンケートを配って『どんな商品が欲しいですか？』って聞けば一発で答えが出るよね！",
        "aiAnswer": "お客さま自身も『本当はこんな商品が欲しい』と言葉にできていないことが多いんだ！だからP7では、まず少人数への『グループインタビュー』で生の不満や意外な使い方の仮説を掘り出し、その仮説を『アンケート調査』で大規模に検証する順番を大切にするんだよ。",
        "questionConclusion": "仮説なきアンケートは空振り",
        "points": [
          "商品企画七つ道具（P7）は7手法をバラバラに使うのではなく、「定性調査で仮説発見 → 定量調査で市場検証 → アイデア発想・選択 → 仕様最適化」という流れで連携させる。",
          "事前仮説なしにアンケートだけ実施しても表面的な要望しか集まらないため、グループインタビュー等による深い観察と対話が起点になる。"
        ],
        "questionFigure": {
          "asset": "seven-tools-product-planning-q1",
          "alt": "1000人に聞いたのに当たり前の答えばかり…"
        },
        "answerFigure": {
          "asset": "seven-tools-product-planning-a1",
          "alt": "定性で仮説を掘り、定量で確かめる！　インタビューと調査の連携が要"
        }
      },
      {
        "perspective": "視点2：「全部盛りアンケート」ではなくコンジョイント分析で本音を引き出す",
        "cueQuestion": "アンケートで『軽い方がいい？』『電池が長持ちがいい？』『安い方がいい？』って聞いたら、みんな全部『はい！』って答えるよ。結局どれを優先すればいいの？",
        "aiAnswer": "人はタダなら全部欲しいと答えるからね！そこでP7の『コンジョイント分析』を使うんだ。『軽くて高い案』と『重くて安い案』のように複数の条件を組み合わせた商品カードを比較して選んでもらうことで、お客さまが本当に重視する要素と価格のバランスを数値で突き止められるんだよ。",
        "questionConclusion": "個別質問では優先順位が出ない",
        "points": [
          "単独の希望調査では顧客がすべての性能を望むため優先順位がつかないが、コンジョイント分析で複数属性の組合わせを評価させると真の重視度（効用値）を把握できる。",
          "P7の最終段階にある「品質表」で企画コンセプトを設計特性へ変換することで、マーケティングと設計・製造部門の分断を防げる。"
        ],
        "questionFigure": {
          "asset": "seven-tools-product-planning-q2",
          "alt": "全部大事って言われても決められない…"
        },
        "answerFigure": {
          "asset": "seven-tools-product-planning-a2",
          "alt": "組み合わせ比較で本当の優先度がわかる！　トレードオフ比較で本音を測定"
        }
      }
    ],
    "quizzes": [
      {
        "question": "商品企画七つ道具（P7）の進め方として、グループインタビューとアンケート調査を組み合わせる主な理由はどれか。",
        "choices": [
          "グループインタビューだけで全日本の市場シェアを正確に確定させ、アンケートは一切使わないため",
          "グループインタビューで顧客の潜在的な不満や仮説を深く掘り起こし、アンケート調査でその仮説の広がりを定量的に検証するため",
          "社内の開発者同士だけで議論を完結させ、外部の顧客の意見を聞かずに済ませるため"
        ],
        "answerIndex": 1,
        "explanation": "定性的な深掘り（グループインタビュー）で良い仮説をつくり、定量調査（アンケート）で妥当性を検証する二段構えがP7の基本フローです。"
      },
      {
        "question": "商品企画七つ道具（P7）に含まれる「コンジョイント分析」が特に威力を発揮する場面はどれか。",
        "choices": [
          "価格・重さ・機能など複数の要素を組み合わせた商品案を顧客に比較してもらい、どの要素をどれだけ重視しているか優先度を明らかにする場面",
          "工場のラインで発生したネジの締め忘れ件数を曜日別に集計する場面",
          "倉庫内の在庫金額を大きい順に並べて管理ランクを決める場面"
        ],
        "answerIndex": 0,
        "explanation": "コンジョイント分析は、複数属性のトレードオフを含む商品プロファイルを評価させることで、顧客の本音の重視度と最適な仕様の組み合わせを見出す手法です。"
      }
    ],
    "related": {
      "prerequisites": [
        "market-in-vs-product-out"
      ],
      "extensions": [
        "term-017",
        "term-004"
      ]
    }
  }
};
