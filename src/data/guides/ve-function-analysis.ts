export default {
  "id": "ve-function-analysis",
  "title": "機能系統図（FAST）",
  "href": "/guides/engineer/ve-function-analysis",
  "category": "quality",
  "domainId": "design-qa",
  "registeredOn": "2026-12-09",
  "number": 113,
  "summary": "モノの形にとらわれず、「結局この部品は何の役目を果たしているの？」を右へ「どうやって？（手段）」、左へ「なぜ？（目的）」と問いかけて整理する設計図。",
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
      "Function Analysis System Technique"
    ]
  },
  "related": [
    {
      "id": "term-077",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "term-073",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-072",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "機能系統図（FAST）",
    "english": "Function Analysis System Technique",
    "formalDefinition": "VE（バリューエンジニアリング）において、製品やサービスが果たすべき機能を「目的（なぜ）」と「手段（どうやって）」の論理関係で左から右へ体系的に展開・整理し、コスト削減や価値向上の着眼点を特定するための樹形図。",
    "definitionSource": "日本バリュー・エンジニアリング協会（SJVE）VE基本手順・ビジネス・キャリア検定（生産管理プランニング）に基づく。",
    "plainSummary": "モノの形にとらわれず、「結局この部品は何の役目を果たしているの？」を右へ「どうやって？（手段）」、左へ「なぜ？（目的）」と問いかけて整理する設計図。思い込みを外して、もっと安くて良い別アイデアを見つける魔法の地図です。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "ve-leader" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "ve-function-analysis-concept",
      "lead": "機能系統図（FAST）"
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
            "label": "デザインレビュー",
            "termId": "term-073"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "DFM/DFA",
            "termId": "term-072"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「部品名やモノの形」をそのまま書いてしまう失敗",
        "cueQuestion": "機能系統図を作るなら、ボールペンの部品リストを並べて『バネ』『インク芯』『クリップ』って箱に書けばすぐ完成するよね？",
        "aiAnswer": "それだと部品の値下げ交渉しか思いつかないよ！FASTでは必ず『名詞＋動詞』で機能を定義するんだ。たとえば『バネ』ではなく『芯を戻す』と機能に置き換えれば、『バネをなくしてスライド式やキャップ式にする』といった部品そのものを消す画期的な代替案が生まれるんだよ。",
        "questionConclusion": "モノに縛られると発想が狭い",
        "points": [
          "機能系統図では部品名や材質を書かず、「熱を伝える」「力を支える」のように「名詞＋動詞」の2語で機能を定義する。",
          "現在のモノの形から一度離れて機能に抽象化することで、部品統合や別原理への置き換えといった抜本的なVE改善案を創出できる。"
        ],
        "questionFigure": {
          "asset": "ve-function-analysis-q1",
          "alt": "部品名を並べて安くすればいいんでしょ？"
        },
        "answerFigure": {
          "asset": "ve-function-analysis-a1",
          "alt": "機能で書けば部品ごと置き換えられる！　名詞と動詞の抽象化が突破口"
        }
      },
      {
        "perspective": "視点2：「目的と手段のチェック（なぜ・どうやって）」でムダな機能を見抜く",
        "cueQuestion": "機能を全部書き出して線をつないだのに、どの機能から改善に着手すればいいのかサッパリ分からないよ…",
        "aiAnswer": "そんなときは2つのチェックを使うんだ！まず右から左へ『なぜ？』と辿って、本来の目的につながらない不要な機能がないか探す。次に、各機能の箱に『現在かかっているコスト』を並べてみると、役割が小さいのに高コストな『お宝改善ポイント』が一目で浮かび上がるよ。",
        "questionConclusion": "優先度が見えないと動けない",
        "points": [
          "左方向へ「なぜ（目的）」、右方向へ「どうやって（手段）」を検証することで、抜け漏れや論理の飛躍、本来の目的に不要な機能を発見できる。",
          "作成した機能系統図に機能別コストを紐づけることで、コスト比重が大きい割に重要度が低い機能を特定し、改善の優先順位を明確にできる。"
        ],
        "questionFigure": {
          "asset": "ve-function-analysis-q2",
          "alt": "全部大事に見えて選べないよ…"
        },
        "answerFigure": {
          "asset": "ve-function-analysis-a2",
          "alt": "機能とコストのズレが一目瞭然！　機能別コスト分析で狙いを絞る"
        }
      }
    ],
    "quizzes": [
      {
        "question": "機能系統図（FAST）を作成する際、各ブロックに記載する「機能定義」の基本ルールとして最も適切なものはどれか。",
        "choices": [
          "現在の部品名と材質をそのまま具体的に記入する",
          "製造担当者の部署名と作業時間を中心に記述する",
          "モノの形にとらわれず「名詞と動詞」の短い組み合わせで果たすべき役割を表現する"
        ],
        "answerIndex": 2,
        "explanation": "機能系統図では「インクを運ぶ」「衝撃を吸収する」のように名詞と動詞で機能を定義することで、現行部品にとらわれない自由な代替案の発想を促します。"
      },
      {
        "question": "機能系統図（FAST）で右方向と左方向に論理関係を確認する際の正しい問いかけの組み合わせはどれか。",
        "choices": [
          "右方向に「いくらで（価格）」、左方向に「だれが（担当者）」と問いかけて検証する",
          "右方向に「どうやって（手段）」、左方向に「なぜ（目的）」と問いかけて検証する",
          "右方向に「いつ（納期）」、左方向に「どこで（工場名）」と問いかけて検証する"
        ],
        "answerIndex": 1,
        "explanation": "機能系統図は左が上位の目的、右がそれを実現する手段となる構造です。右へ「どうやって」、左へ「なぜ」と辿って論理の整合性を検証します。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-077"
      ],
      "extensions": [
        "term-073",
        "term-072"
      ]
    }
  }
};
