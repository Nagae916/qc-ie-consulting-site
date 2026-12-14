export default {
  "id": "fishbone-diagram",
  "title": "特性要因図（フィッシュボーン）",
  "href": "/guides/engineer/fishbone-diagram",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": ["design-qa"],
  "registeredOn": "2026-12-09",
  "number": 394,
  "summary": "右端に「困っている結果（不良や遅れ）」を置き、左から「人・機械・材料・方法（4M）」の大骨に沿って「なぜ起きた？」を魚の骨のように書き出す原因整理マップ。",
  "unified_group": "記述統計・QC七つ道具",
  "index": {
    "field": "data",
    "theme": "methods",
    "secondary": [],
    "themeTags": [
      "methods"
    ],
    "processTags": [
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Cause-and-Effect Diagram (Fishbone)",
      "石川ダイアグラム"
    ]
  },
  "related": [
    {
      "id": "term-052",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "qc-story",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "特性要因図（フィッシュボーン）",
    "english": "Cause-and-Effect Diagram (Fishbone)",
    "formalDefinition": "解決したい品質問題などの「結果（特性）」を右端に置き、そこへ影響を与える「原因（要因）」を大骨・中骨・小骨へと魚の骨状に体系的に整理・可視化することで、原因の抜け漏れを防ぎ真因を絞り込むQC七つ道具の手法（石川馨博士が考案したため石川ダイアグラムとも呼ばれる）。",
    "definitionSource": "石川馨『品質管理入門』・JIS Z 8101・QC検定（2級・3級）・ビジネス・キャリア検定に基づく。",
    "plainSummary": "右端に「困っている結果（不良や遅れ）」を置き、左から「人・機械・材料・方法（4M）」の大骨に沿って「なぜ起きた？」を魚の骨のように書き出す原因整理マップ。全員の頭の中を1枚の絵に並べて、見落としゼロで真犯人を探せます。",
    "certifications": [
      { "certId": "qc-kentei" },
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "fishbone-diagram-concept",
      "lead": "特性要因図（フィッシュボーン）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "QC七つ道具",
            "termId": "term-052"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "4M（人・機械・材料・方法）",
            "termId": "four-m"
          },
          {
            "label": "なぜなぜ分析（真因追求）",
            "termId": "five-whys"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "QCストーリー（問題解決型・課題達成型）",
            "termId": "qc-story"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「大骨と中骨を少し書いて終わり」では真因に届かない",
        "cueQuestion": "特性要因図に『人：不注意』『機械：調子が悪い』『方法：手順ミス』って書けたよ！これで原因分析は完了だね！",
        "aiAnswer": "『不注意』や『調子が悪い』は原因じゃなくてただの感想だよ！特性要因図では『なぜ不注意が起きた？→照明が暗い＋似た部品が隣にある』のように、具体的な行動や設備条件が浮かぶ小骨・孫骨まで『なぜ』を掘り下げないと、ポカヨケや標準改定といった効く対策につながらないんだ。",
        "questionConclusion": "抽象語止まりでは対策が打てない",
        "points": [
          "特性要因図は「不注意」「意識不足」といった抽象的な言葉で止めず、物理的・手順的に手を打てる具体的な小骨・孫骨レベルまで掘り下げることが肝心。",
          "4M（人・機械・材料・方法）やサービス業の4P・環境（Measurement/Environment）を大骨に使うことで、思い込みによる検討漏れを防げる。"
        ],
        "questionFigure": {
          "asset": "fishbone-diagram-q1",
          "alt": "原因は『不注意』って書けたから終わり！"
        },
        "answerFigure": {
          "asset": "fishbone-diagram-a1",
          "alt": "具体的に直せるレベルまで小骨を掘る！　小骨まで深掘りして対策可能に"
        }
      },
      {
        "perspective": "視点2：「魚の骨を描いたら原因が証明された」と勘違いする罠",
        "cueQuestion": "会議でみんなでブレインストーミングして立派な特性要因図が完成したよ！一番それっぽい小骨を真因と決めてすぐ設備投資しよう！",
        "aiAnswer": "ちょっと待って！特性要因図に書き出した小骨は、まだ全員の頭から出た『原因の仮説リスト』にすぎないんだ。本当にそれが原因かどうかは、現場で実測データを取って散布図や層別で裏付け検証（事実確認）して、初めて赤丸の『真因』に確定できるんだよ。",
        "questionConclusion": "骨に書いた段階ではただの仮説",
        "points": [
          "特性要因図は「原因候補（仮説）を漏れなく整理する道具」であり、書き出しただけでは真因が証明されたことにならない。",
          "抽出した有力要因は必ず現場観察やデータ（散布図・層別・実験）で因果関係を検証し、事実に基づいて真因を特定してから対策を打つ。"
        ],
        "questionFigure": {
          "asset": "fishbone-diagram-q2",
          "alt": "みんな納得したからこれが真因に違いない！"
        },
        "answerFigure": {
          "asset": "fishbone-diagram-a2",
          "alt": "仮説を現場データで検証して真因を確定！　仮説整理と事実検証はセット"
        }
      }
    ],
    "quizzes": [
      {
        "question": "特性要因図（フィッシュボーン）で原因を掘り下げていく際、実務で最も避けるべき書き方はどれか。",
        "choices": [
          "「作業者の不注意」「確認不足」など抽象的な言葉で枝を止めてしまい、具体的な背景条件まで掘り下げないこと",
          "4M（人・機械・材料・方法）などの枠組みを使って、関係部門のメンバーと抜け漏れなく要因を洗い出すこと",
          "右端に具体的な問題（特性）を1つに絞って設定し、原因とのつながりを矢印で整理すること"
        ],
        "answerIndex": 0,
        "explanation": "抽象的な精神論で止めると有効な再発防止策が打てません。具体的な設備状態・配置・手順条件などの小骨・孫骨まで掘り下げることが重要です。"
      },
      {
        "question": "ブレインストーミングで特性要因図を作成した直後の、正しい次ステップはどれか。",
        "choices": [
          "特性要因図が描けた時点で問題が解決したとみなし、以降の検証や対策は行わない",
          "最も声の大きい参加者が推した要因を検証なしで真因と断定し、直ちに高額設備を購入する",
          "書き出した要因はあくまで仮説であるため、現場での観察やデータ計測によって因果関係を検証し真因を絞り込む"
        ],
        "answerIndex": 2,
        "explanation": "特性要因図は仮説を体系化するツールです。必ず事実・データによる裏付け検証を行ってから真因を確定し対策へ進みます。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-052"
      ],
      "extensions": [
        "qc-story"
      ]
    }
  }
};
