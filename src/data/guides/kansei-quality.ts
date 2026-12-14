export default {
  "id": "kansei-quality",
  "title": "感性品質",
  "href": "/guides/engineer/kansei-quality",
  "category": "quality",
  "domainId": "customer-service",
  "secondaryDomains": ["design-qa"],
  "registeredOn": "2026-12-09",
  "number": 323,
  "summary": "スペック表の数字には出にくいけれど、「なんだか好き！また使いたい！」と思わせる五感の心地よさが感性品質です。",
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
      "Kansei Quality"
    ]
  },
  "related": [
    {
      "id": "attractive-quality",
      "role": "prerequisite",
      "reason": "前提"
    }
  ],
  "platform": {
    "term": "感性品質",
    "english": "Kansei Quality",
    "formalDefinition": "強度・精度・寿命など数値で客観的に測りやすい「機能品質」に対し、手触り・音・香り・外観の美しさ・操作の心地よさ・高級感など、人間の五感や感情に訴えかけて満足や愛着を生む品質要素。",
    "definitionSource": "品質管理検定（QC検定）公式テキスト・感性工学（長町三生ほか）および品質設計論に基づく。",
    "plainSummary": "車のドアが「ドスッ」と重厚に閉まる音、スマホの気持ちいいクリック感、包丁の握りやすさ——スペック表の数字には出にくいけれど、「なんだか好き！また使いたい！」と思わせる五感の心地よさが感性品質です。",
    "certifications": [
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "kansei-quality-concept",
      "lead": "感性品質"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "魅力的品質",
            "termId": "attractive-quality"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "官能検査",
            "termId": "sensory-evaluation"
          },
          {
            "label": "デザイン思考",
            "termId": "design-thinking"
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
        "perspective": "視点1：「感性＝センス任せで数値化できない」の落とし穴",
        "cueQuestion": "感性品質って『おしゃれ』『気持ちいい』みたいな人の感覚でしょ？それならエンジニアの出番はなくて、デザイナーのセンス任せにするしかないよね？",
        "aiAnswer": "そこを科学するのが『感性工学』と『官能検査』だよ！例えば『高級なドアの閉まり音』なら、複数の音を人に聴き比べてもらう官能検査と周波数分析を組み合わせて『低周波のピークをこの範囲に抑える』と物理量へ翻訳するんだ。そうすれば工場でも毎回ブレずに量産できるんだよ！",
        "questionConclusion": "言葉のままでは再現・量産できない",
        "points": [
          "感性品質はセンス任せの曖昧な要素ではなく、官能検査や感性工学によって物理的な設計パラメータ（音・荷重・表面粗さ等）へ翻訳できる。",
          "物理値に落とし込むことで、設計意図を工場の製造・検査基準まで一貫して伝え、狙った心地よさを安定量産できる。"
        ],
        "questionFigure": {
          "asset": "kansei-quality-q1",
          "alt": "感覚なんて数字にできないよ…"
        },
        "answerFigure": {
          "asset": "kansei-quality-a1",
          "alt": "五感の評価を物理の設計値へ翻訳！　感性を物理特性に落として作り込む"
        }
      },
      {
        "perspective": "視点2：機能品質が成熟した市場でこそ「感性品質」が価格決定力を生む",
        "cueQuestion": "見た目の質感やボタンの押し心地にお金をかけるより、基本性能を安くする方がお客さんに喜ばれるんじゃない？",
        "aiAnswer": "基本機能（壊れない・動く）がどの会社でも当たり前になった成熟市場では、機能スペックだけの差はすぐ追いつかれて値下げ競争に陥るんだ。使い心地・音・デザインといった『感性品質』で魅力的品質を作り出せると、価格を下げずに選ばれる強いブランドになるんだよ。",
        "questionConclusion": "機能横並びは消耗戦の価格競争",
        "points": [
          "機能品質は顧客満足の土台として不可欠だが、成熟市場では他社と横並びになりやすく差別化が難しい。",
          "感性品質を磨くことで、顧客の記憶と愛着に残る魅力的品質を生み出し、価格競争から抜け出す競争優位を築ける。"
        ],
        "questionFigure": {
          "asset": "kansei-quality-q2",
          "alt": "性能が同じなら安い方が勝つ！"
        },
        "answerFigure": {
          "asset": "kansei-quality-a2",
          "alt": "五感の差別化で価格競争から脱出！　感性品質がブランドと利益を守る"
        }
      }
    ],
    "quizzes": [
      {
        "question": "感性品質を実際の製品設計や量産工程へ反映させるためのアプローチとして、最も適切なものはどれか。",
        "choices": [
          "官能評価などで人の感じ方を測定し、周波数・操作荷重・表面粗さなどの物理的な設計値へ翻訳して作り込む",
          "数値化は一切諦め、出荷直前に担当者のその日の気分で合否を判定する",
          "基本機能や安全性をすべて削ってでも、外観の色だけを目立たせる"
        ],
        "answerIndex": 0,
        "explanation": "感性品質は官能検査や統計解析を用いて人の感性評価と物理特性の対応関係を見つけ、具体的な設計・製造仕様へ落とし込むことで安定再現できます。"
      },
      {
        "question": "成熟市場において感性品質が経営・製品戦略上とくに重視される理由はどれか。",
        "choices": [
          "基本機能の差が縮まって価格競争に陥りやすい中で、五感の心地よさや愛着が他社と差別化する強い魅力になるから",
          "感性品質さえ高ければ、製品がすぐ故障しても顧客は一切不満を持たないから",
          "感性品質の設計にはテストや評価が不要で、開発コストがゼロになるから"
        ],
        "answerIndex": 0,
        "explanation": "機能品質の土台を満たしたうえで、五感に響く感性品質（魅力的品質）を高めることが、コモディティ化を防ぎブランド価値を高める決め手になります。"
      }
    ],
    "related": {
      "prerequisites": [
        "attractive-quality"
      ],
      "extensions": []
    }
  }
};
