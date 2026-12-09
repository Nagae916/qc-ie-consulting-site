export default {
  "id": "market-in-vs-product-out",
  "title": "マーケットインとプロダクトアウト",
  "href": "/guides/engineer/market-in-vs-product-out",
  "category": "quality",
  "domainId": "customer-service",
  "registeredOn": "2026-12-09",
  "number": 324,
  "summary": "「お客さんが欲しがっているものから逆算して作る」マーケットインと、「独自技術やアイデアを形にして世に問う」プロダクトアウト。",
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
      "Market-In vs Product-Out"
    ]
  },
  "related": [
    {
      "id": "term-001",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "term-004",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "マーケットインとプロダクトアウト",
    "english": "Market-In vs Product-Out",
    "formalDefinition": "顧客のニーズや困りごとを起点に製品・サービスを企画開発する「マーケットイン」と、自社の保有技術・設備・作り手の発想を起点に製品を開発して市場へ提案する「プロダクトアウト」という2つの事業・開発アプローチ。",
    "definitionSource": "品質管理検定（QC検定）公式テキスト・中小企業診断士（企業経営理論／運営管理）に基づく。",
    "plainSummary": "「お客さんが欲しがっているものから逆算して作る」のがマーケットイン、「うちが誇るスゴい技術やアイデアを形にして世に問う」のがプロダクトアウト。実は「どちらか一方が常に正解」ではなく、市場のフェーズで使い分けるのがプロの発想です。",
    "certifications": [
      { "certId": "qc-kentei" },
      { "certId": "sme-consultant" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "market-in-vs-product-out-concept",
      "lead": "マーケットインとプロダクトアウト"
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
            "label": "品質機能展開（QFD）",
            "termId": "term-004"
          },
          {
            "label": "商品企画七つ道具（P7）",
            "termId": "product-planning-seven-tools"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "需要予測（定性法・定量法）",
            "termId": "demand-forecasting-methods"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「プロダクトアウト＝悪、マーケットイン＝絶対正義」の落とし穴",
        "cueQuestion": "今の時代、作り手の都合を押し付けるプロダクトアウトは完全にダメで、お客さんのアンケートどおりに作るマーケットイン一択だよね？",
        "aiAnswer": "ちょっと待って！『もっと速い馬が欲しい』と言っていたお客さんに、自動車やスマートフォンを思いついて答えてもらうのは難しいんだ。既存市場の改善にはマーケットインが最強だけど、お客さん自身もまだ言語化できていない革新的な新市場を切り拓くには、技術起点のプロダクトアウトの力も欠かせないんだよ。",
        "questionConclusion": "聞きすぎると画期的革新が生まれない",
        "points": [
          "マーケットインは市場のミスマッチを防ぎやすい一方、顧客の言葉どおりに作るだけでは他社と同質化しやすく破壊的イノベーションが生まれにくい。",
          "プロダクトアウトは独りよがりのリスクがある一方、顧客自身がまだ気づいていない潜在価値や新市場を創り出す原動力になる。"
        ],
        "questionFigure": {
          "asset": "market-in-vs-product-out-q1",
          "alt": "お客さんに聞いた通りに作れば勝てる！"
        },
        "answerFigure": {
          "asset": "market-in-vs-product-out-a1",
          "alt": "既存改善はマーケットイン、新市場は技術提案！　顧客理解と独自技術の掛け算が最強"
        }
      },
      {
        "perspective": "視点2：失敗しない王道は「技術を顧客課題に翻訳するハイブリッド」",
        "cueQuestion": "じゃあ、うちが開発したスゴい新技術を世に出したいとき、独りよがりの失敗を避けるにはどうすればいいの？",
        "aiAnswer": "自慢の技術（プロダクトアウトの種）を、そのままスペックで売るのではなく、QFDや現場観察を使って『この技術でお客さんのどんな困りごとを解決できるか』という顧客価値（マーケットイン）へ翻訳するんだ。小さく試作して市場の反応を見ながら磨けば、外さない革新になるよ。",
        "questionConclusion": "技術自慢だけでは財布は開かない",
        "points": [
          "実務で成功する新製品開発は、自社の強み（プロダクトアウト）を顧客の解決したい課題（マーケットイン）へ結びつけるハイブリッド型。",
          "技術スペックをそのまま語るのではなく、顧客にとっての便益・使いやすさへ翻訳し、早期の市場検証で磨き上げることが重要。"
        ],
        "questionFigure": {
          "asset": "market-in-vs-product-out-q2",
          "alt": "すごい技術なのに売れない…"
        },
        "answerFigure": {
          "asset": "market-in-vs-product-out-a2",
          "alt": "独自技術を『顧客の課題解決』へ翻訳！　技術起点×顧客価値翻訳でヒットを生む"
        }
      }
    ],
    "quizzes": [
      {
        "question": "マーケットインの発想にもとづく製品開発の特徴として、最も適切な説明はどれか。",
        "choices": [
          "顧客のニーズや現場の困りごとを起点に企画・設計を逆算するため、市場とのミスマッチを抑えやすい",
          "顧客の声や市場調査を一切行わず、工場の稼働率を上げることだけを目的に大量生産する",
          "競合他社と同じ製品を常に半額以下で販売し続けることを唯一の戦略とする"
        ],
        "answerIndex": 0,
        "explanation": "マーケットインは顧客起点で要求品質を捉えて製品化するアプローチで、ニーズとのズレを防ぎ顧客満足を高めやすいのが強みです。"
      },
      {
        "question": "自社の革新的な独自技術（プロダクトアウトの種）を事業成功につなげるための考え方として、最も適切なものはどれか。",
        "choices": [
          "技術スペックの自慢にとどめず、その技術が顧客のどんな潜在課題や不便を解決できるかへ翻訳し、早期検証で磨く",
          "顧客が理解できなくても構わないので、専門用語だらけのカタログだけで一気に大量生産へ踏み切る",
          "プロダクトアウトは常に失敗するため、自社の独自技術の開発をすべて中止する"
        ],
        "answerIndex": 0,
        "explanation": "独自技術というプロダクトアウトの核を、マーケットインの視点で顧客価値へ翻訳して市場検証を行うハイブリッド型が最も成功率を高めます。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-001"
      ],
      "extensions": [
        "term-004"
      ]
    }
  }
};
