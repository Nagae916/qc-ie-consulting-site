export default {
  "id": "value-formula",
  "title": "価値の定義（V=F/C）",
  "href": "/guides/engineer/value-formula",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": ["customer-service"],
  "registeredOn": "2026-12-09",
  "number": 114,
  "summary": "お客さまが感じる「価値」は、安さだけでもスゴさだけでも決まりません。「どれだけ役に立つか（機能）」を「いくらかかるか（コスト）」で割ったコスパの式。",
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
      "Value Equation (Function / Cost)"
    ]
  },
  "related": [
    {
      "id": "term-077",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "ve-function-analysis",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "価値の定義（V=F/C）",
    "english": "Value Equation (Function / Cost)",
    "formalDefinition": "VE（バリューエンジニアリング）における「価値（Value）」を、製品やサービスが顧客に提供する「機能（Function）」と、それを実現するために要する「コスト（Cost）」の比率（V＝F／C）として定義する基本概念。",
    "definitionSource": "日本バリュー・エンジニアリング協会（SJVE）VE原則・ビジネス・キャリア検定（生産管理プランニング）・QC検定に基づく。",
    "plainSummary": "お客さまが感じる「価値」は、安さだけでもスゴさだけでも決まりません。「どれだけ役に立つか（機能）」を「いくらかかるか（コスト）」で割ったコスパの式。価値を上げる道は「値下げ」だけでなく実は5通りもあります。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "value-formula-concept",
      "lead": "価値の定義（V=F/C）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "VE/VA",
            "termId": "term-077"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "原価企画（ターゲットコスティング）",
            "termId": "target-costing"
          },
          {
            "label": "機能系統図（FAST）",
            "termId": "ve-function-analysis"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「VE＝ただのコストダウン（安物づくり）」の誤解",
        "cueQuestion": "価値を上げるってことは、要するに材料を安くして機能を削って、とにかく原価を下げればいいんでしょ？",
        "aiAnswer": "それはただの『安かろう悪かろう』だよ！分子のF（顧客が求める機能）がコスト以上に落ちてしまったら、価値Vはむしろ下がっちゃうんだ。本当に必要な機能はしっかり守りながらムダなコストだけ下げる、あるいは少しコストを足してもそれ以上に機能を大きく伸ばすのがVEの考え方だよ。",
        "questionConclusion": "必要な機能を削ると価値低下",
        "points": [
          "VEにおける価値向上は単なる原価低減ではなく、顧客に必要な機能を確保したうえで機能とコストの比率（V＝F／C）を高める活動。",
          "コストが多少増えてもそれを大きく上回る機能向上が得られる場合や、不要な過剰品質を除いてコストを大幅に下げられる場合も価値は向上する。"
        ],
        "questionFigure": {
          "asset": "value-formula-q1",
          "alt": "とにかく安くすれば価値アップ！"
        },
        "answerFigure": {
          "asset": "value-formula-a1",
          "alt": "機能の維持・向上とコストのバランス！　価値向上はコスト削減だけではない"
        }
      },
      {
        "perspective": "視点2：「過剰品質（オーバースペック）」が価値を下げるメカニズム",
        "cueQuestion": "じゃあ逆に、コストを気にせず機能をモリモリ全部盛りにして最高スペックにすれば、価値は必ず上がるよね？",
        "aiAnswer": "そこが落とし穴！式の分子Fに入るのは『作り手が自慢したい機能』じゃなくて、『お客さまが本当に必要として対価を払う機能』だけなんだ。誰も使わないオーバースペックを足すと、分子Fは増えないのに分母のコストCだけ膨らんで、価値Vは大きく下がってしまうんだよ。",
        "questionConclusion": "使われない機能はただのコスト",
        "points": [
          "価値の式における機能（F）は企業側の自己満足ではなく、顧客が求める必要機能を基準に評価しなければならない。",
          "顧客が使わない過剰品質（オーバースペック）はコスト（C）だけを押し上げるため、適正品質への見直しが強力な価値向上策になる。"
        ],
        "questionFigure": {
          "asset": "value-formula-q2",
          "alt": "機能が多いほど価値が高いはず！"
        },
        "answerFigure": {
          "asset": "value-formula-a2",
          "alt": "顧客視点で不要な過剰品質をそぎ落とす！　顧客基準の機能定義が価値を決める"
        }
      }
    ],
    "quizzes": [
      {
        "question": "VEにおける価値の定義に基づき、価値を高めるアプローチとして最も適切な説明はどれか。",
        "choices": [
          "顧客が求める機能を維持または向上させながら、コストとの比率を全体として高める",
          "必要な機能を犠牲にしてでも、常に製造コストだけを最小限まで削り落とす",
          "コストを一切考慮せず、技術的に可能なすべての機能を製品に搭載する"
        ],
        "answerIndex": 0,
        "explanation": "価値は機能とコストの比率で決まるため、機能維持でのコスト低減だけでなく、コスト微増を上回る大幅な機能向上や過剰機能の整理も含めて総合的に高めます。"
      },
      {
        "question": "顧客が求めていない過剰品質（オーバースペック）を製品に追加し続けた場合、VEの観点からどのような問題が起きるか。",
        "choices": [
          "市場での販売価格をどれだけ高くしても、すべての顧客が無条件に購入するようになる",
          "部品点数が増えることで、必ず製造リードタイムが短縮されて原価も下がる",
          "顧客にとっての有効な機能が増えない一方でコストだけが膨らみ、結果として価値が低下する"
        ],
        "answerIndex": 2,
        "explanation": "顧客が不要とする機能は価値の分子を押し上げず、分母のコストだけを増やすため、かえって製品価値を損なう原因になります。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-077"
      ],
      "extensions": [
        "ve-function-analysis"
      ]
    }
  }
};
