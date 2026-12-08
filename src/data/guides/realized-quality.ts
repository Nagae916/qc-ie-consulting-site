export default {
  "id": "realized-quality",
  "title": "できばえの品質",
  "href": "/guides/engineer/realized-quality",
  "category": "quality",
  "domainId": "design-qa",
  "summary": "設計の「ねらい」どおりに、現場で実際に仕上がった結果の精度と安定度。",
  "registeredOn": "2026-12-03",
  "number": 105,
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
      "Quality of Conformance (Realized)"
    ]
  },
  "related": [
    {
      "id": "target-quality",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "conformance-quality",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-054",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-004",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "できばえの品質",
    "english": "Quality of Conformance (Realized)",
    "formalDefinition": "企画・設計で定めた「ねらいの品質（設計品質）」に対して、実際に製造・提供された製品やサービスがどれだけ忠実に実現できているかを表す品質。「適合品質」と同義で使われる。",
    "definitionSource": "JIS Z 8101-2／日本品質管理学会（JSQC）",
    "plainSummary": "設計の「ねらい」どおりに、現場で実際に仕上がった結果の精度と安定度。",
    "certifications": [
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "realized-quality-concept",
      "lead": "ねらいの品質とできばえの品質のギャップ構造"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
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
            "label": "適合品質",
            "href": "/guides/engineer/conformance-quality"
          },
          {
            "label": "工程能力",
            "href": "/guides/engineer/process-capability"
          },
          {
            "label": "品質機能展開（QFD）",
            "href": "/guides/engineer/qfd"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "抜取検査（準備中）"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「できばえの品質」を高めるには、出荷検査を厳しくすればいいのか？",
        "cueQuestion": "できばえの品質を上げるなら、工場の最後にベテラン検査員をたくさん並べて、不良品を全部はじけば解決キュ！",
        "questionConclusion": "検査で不良をはじくだけではコストと流出リスクが残る",
        "aiAnswer": "検査は「できてしまった不良」を見つけるだけで、製品そのものを良くはしてくれないピヨ！\nしかも不良を作って捨てれば材料も作業時間もムダになるし、人間が検査する限り100%の見逃しゼロは難しいピヨね。\nできばえの品質は「検査で選別する」のではなく、作業標準・設備保全・ポカヨケによって**「工程の中で不良を作らない（工程内作り込み）」**のが王道ピヨよ。",
        "points": [
          "品質は工程で作り込む：検査は最後の砦であり、できばえの品質向上は製造プロセス自体の安定化で行う。",
          "不良コストの削減：不良を未然に防ぐことで、廃棄・手直し・検査工数のムダを同時に減らせる。"
        ],
        "questionFigure": {
          "asset": "realized-quality-q1",
          "alt": "検査を増やせば安心？"
        },
        "answerFigure": {
          "asset": "realized-quality-a1",
          "alt": "品質は工程で作り込む！　検査頼みから「工程内で不良を作らない仕組み」へ"
        }
      },
      {
        "perspective": "視点2：1個だけ「完璧な試作品」ができれば、できばえの品質は合格か？",
        "cueQuestion": "熟練の職人さんが作ったサンプル1個を測ったら、設計値と0.001mmの誤差もなかったキュ！できばえの品質は満点キュ！",
        "questionConclusion": "量産では「何万個作っても揃う再現性」が問われる",
        "aiAnswer": "試作品1個が完璧でも、量産で1万個作ったときに人や日によって品質がバラバラなら、できばえの品質が高いとは言えないピヨ。\n材料ロットの違い、季節の温度変化、作業者の交代があっても、同じ水準を安定して出し続けられる「再現性」こそが現場の実力ピヨね。\n4M（人・機械・材料・方法）の変動を抑える管理が欠かせないピヨよ。",
        "points": [
          "量産での再現性：1個の成功ではなく、継続的に何千・何万個作ってもバラつかない状態を目指す。",
          "4M変動の管理：人・機械・材料・方法の変化点を押さえ、異常の兆候を管理図などで早期に捉える。"
        ],
        "questionFigure": {
          "asset": "realized-quality-q2",
          "alt": "1個完璧なら量産もOK？"
        },
        "answerFigure": {
          "asset": "realized-quality-a2",
          "alt": "誰がいつ作っても同じ品質！　1個の完璧さより量産時の安定した再現性が本質"
        }
      }
    ],
    "quizzes": [
      {
        "question": "「できばえの品質」を高めるための最も本質的なアプローチはどれか？",
        "choices": [
          "最終出荷検査の人員を倍増させて不良品を選別する",
          "作業標準化やポカヨケにより、製造工程の中で不良が発生しない仕組みを作る",
          "顧客アンケートを増やして新製品のデザイン案を集める"
        ],
        "answerIndex": 1,
        "explanation": "「品質は工程で作り込む」のが基本であり、検査による事後選別ではなく工程自体を安定させて不良の発生を防ぐことが本質です。"
      },
      {
        "question": "「ねらいの品質」と「できばえの品質」の組み合わせとして正しいものはどれか？",
        "choices": [
          "ねらいの品質＝設計品質、できばえの品質＝適合品質",
          "ねらいの品質＝適合品質、できばえの品質＝設計品質",
          "ねらいの品質＝検査品質、できばえの品質＝市場品質"
        ],
        "answerIndex": 0,
        "explanation": "企画・設計で目標とする仕様が「ねらいの品質（設計品質）」、実際に仕様どおり仕上がった結果が「できばえの品質（適合品質）」です。"
      }
    ],
    "related": {
      "prerequisites": [
        "target-quality"
      ],
      "extensions": [
        "conformance-quality",
        "term-054",
        "term-004"
      ]
    }
  }
};
