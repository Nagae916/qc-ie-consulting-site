export default {
  "id": "initial-flow-control",
  "title": "初期流動管理",
  "href": "/guides/engineer/initial-flow-control",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": ["production"],
  "registeredOn": "2026-12-07",
  "number": 108,
  "summary": "新製品の量産スタート直後は、試作では出なかった思わぬ不具合が起きやすい「いちばん危ない時期」。",
  "unified_group": "プロセス保証・QMS",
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
      "Initial Flow Control"
    ]
  },
  "related": [
    {
      "id": "term-073",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "qa-network",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "daily-management",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "初期流動管理",
    "english": "Initial Flow Control",
    "formalDefinition": "新製品の量産開始直後や、設計変更・設備更新・材料変更などの直後に、工程が安定するまでの一定期間（または一定数量）だけ検査頻度や監視体制を強化し、潜在的な初期不良を早期発見・是正する特別管理活動。",
    "definitionSource": "品質管理検定（QC検定）公式テキスト・ビジネス・キャリア検定（生産管理）の品質保証・量産立上げ管理に基づく。",
    "plainSummary": "新製品の量産スタート直後は、試作では出なかった思わぬ不具合が起きやすい「いちばん危ない時期」。工程が安定するまで期間限定で監視の目を増やし、問題が出たらすぐ直す集中ケア期間です。",
    "certifications": [
      { "certId": "qc-kentei" },
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "initial-flow-control-concept",
      "lead": "初期流動管理"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "デザインレビュー",
            "href": "/guides/engineer/design-review"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "QAネットワーク",
            "href": "/guides/engineer/qa-network"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "日常管理（SDCAとPDCA）",
            "href": "/guides/qc/daily-management"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「試作でOKだったから量産も大丈夫」の落とし穴",
        "cueQuestion": "デザインレビューも通ったし、試作品10個は全部テストに合格したよ。そのまま普通の日常管理で量産を始めていいよね？",
        "aiAnswer": "試作は熟練者がじっくり作ることが多いけど、量産になると高速稼働・複数作業者・金型温度の上昇・部品ロット差など、試作では隠れていたばらつきが一気に顔を出すんだ。だから量産立ち上げ直後は『初期流動管理』を挟んで異常を早期に潰し込むんだよ。",
        "questionConclusion": "試作と量産は別世界",
        "points": [
          "試作段階では現れない設備の連続稼働負荷、作業者の習熟差、部品ロット変動が量産直後に顕在化しやすい。",
          "新製品だけでなく、設計変更・設備移設・仕入先変更などの大きな変化点でも初期流動管理を適用する。"
        ],
        "questionFigure": {
          "asset": "initial-flow-control-q1",
          "alt": "試作で合格したから大丈夫！"
        },
        "answerFigure": {
          "asset": "initial-flow-control-a1",
          "alt": "立ち上げの揺らぎを集中監視！　量産特有のばらつきを初期で潰す"
        }
      },
      {
        "perspective": "視点2：「いつまでもダラダラ続ける」のも間違い",
        "cueQuestion": "念には念を入れて、初期流動管理の全数検査をずっと続けたほうが安全じゃないの？",
        "aiAnswer": "初期流動管理はあくまで『期間限定の特別体制』だよ。あらかじめ『不良率〇％以下を3ロット連続』『工程能力指数Cp≧1.33』といった解除基準を決めておき、安定を確認したら速やかに日常管理へ移行するのがルールなんだ。",
        "questionConclusion": "終わらない特別管理は現場を潰す",
        "points": [
          "初期流動管理は、あらかじめ「対象範囲・強化内容・期間・解除基準」を定めて実施する期間限定の活動。",
          "工程の安定（工程能力や不良率の目標達成）を確認したら、正式な承認を経て日常管理（SDCA）へ引き継ぐ。"
        ],
        "questionFigure": {
          "asset": "initial-flow-control-q2",
          "alt": "ずっと強化検査すれば安心！"
        },
        "answerFigure": {
          "asset": "initial-flow-control-a2",
          "alt": "解除基準を満たしたら日常管理へ！　開始条件と解除基準を必ず決める"
        }
      }
    ],
    "quizzes": [
      {
        "question": "初期流動管理を実施する主なタイミングとして、最も適切なものはどれか。",
        "choices": [
          "新製品の量産開始直後や、大きな設計変更・設備変更・材料変更の直後",
          "製品の生産終了が決定し、最後の在庫ロットをすべて出荷し終えた直後",
          "工程が長年安定して稼働しており、不良率がゼロで推移している定常期"
        ],
        "answerIndex": 0,
        "explanation": "初期流動管理は、新製品の量産立ち上げや大きな変更点（4M変更など）の直後に生じやすい潜在的な初期不良を早期発見・是正するために行います。"
      },
      {
        "question": "初期流動管理を終了し、通常の日常管理へ移行する際の運用ルールとして正しいものはどれか。",
        "choices": [
          "検査コストが予算を超過した時点で、品質状態にかかわらず自動的に終了する",
          "あらかじめ定めた工程能力や不良率などの解除基準を満たしたことを確認して移行する",
          "品質安全を最優先し、解除基準を設けずに生産終了まで強化検査を永続的に続ける"
        ],
        "answerIndex": 1,
        "explanation": "初期流動管理は期間限定の特別体制であり、事前に設定した解除基準（不良率や工程能力指数の安定など）の達成を確認・承認したうえで日常管理へ移行します。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-073"
      ],
      "extensions": [
        "qa-network",
        "daily-management"
      ]
    }
  }
};
