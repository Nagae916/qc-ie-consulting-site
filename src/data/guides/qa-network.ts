export default {
  "id": "qa-network",
  "title": "QAネットワーク",
  "href": "/guides/engineer/qa-network",
  "category": "quality",
  "domainId": "design-qa",
  "registeredOn": "2026-12-07",
  "number": 107,
  "summary": "「うっかりミスが起きない工夫」と「起きても次の工程へ通さない工夫」の二重の網を工場全体に張り、どの工程の網目が粗いかを点数で見える化する仕組みです。",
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
      "Quality Assurance Network"
    ]
  },
  "related": [
    {
      "id": "quality-assurance-system",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "term-046",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "QAネットワーク",
    "english": "Quality Assurance Network",
    "formalDefinition": "製造工程における「不良を発生させない仕組み（発生防止）」と「万一発生しても後工程へ流さない仕組み（流出防止）」の2軸で、各工程の保証レベルをマトリックス上に可視化・評価する品質保証手法。",
    "definitionSource": "品質管理検定（QC検定）公式テキスト・トヨタ生産方式／品質保証活動における「QAネットワーク（保証の網）」手法に基づく。",
    "plainSummary": "「うっかりミスが起きない工夫」と「起きても次の工程へ通さない工夫」の二重の網を工場全体に張り、どの工程の網目が粗いかを点数で見える化する仕組みです。",
    "certifications": [
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "qa-network-concept",
      "lead": "QAネットワーク"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "品質保証体系図",
            "href": "/guides/engineer/quality-assurance-system"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "QC工程図（QC工程表）（将来接続予定）"
          },
          {
            "label": "ポカヨケ（将来接続予定）"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "変更管理",
            "href": "/guides/engineer/change-management"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「作業者が気をつければ防げる」の限界",
        "cueQuestion": "作業標準書に『必ず目視確認すること』って赤字で書いたし、朝礼でも注意喚起したから、もう不良は出ないよね？",
        "aiAnswer": "QAネットワークでは、人の注意力頼み（目視・手作業チェック）は最も低いランクとして評価するんだ。疲れたり急いだりすれば誰でもミスをする。だから治具やセンサー、自動停止装置など『仕組みのランク』を上げて網目を細かくするのが鉄則だよ。",
        "questionConclusion": "人の注意力は必ず揺らぐ",
        "points": [
          "QAネットワークでは、人の目視や注意力に頼る保証は低ランク、設備や治具による自動防止・自動検知は高ランクと評価する。",
          "「気をつける」という精神論から脱却し、低ランク工程を優先して仕組み改善（ポカヨケ等）へ投資できる。"
        ],
        "questionFigure": {
          "asset": "qa-network-q1",
          "alt": "気合と目視でしっかり確認！"
        },
        "answerFigure": {
          "asset": "qa-network-a1",
          "alt": "仕組みのランクを上げよう！　注意喚起より仕組みでランク上げ"
        }
      },
      {
        "perspective": "視点2：「発生防止」と「流出防止」の2段構えで見る",
        "cueQuestion": "不良が起きないようにすればいいんだから、発生防止の対策だけチェックしておけば十分じゃない？",
        "aiAnswer": "理想は発生ゼロだけど、設備の摩耗や部品のばらつきなど想定外は起こり得るよね。QAネットワークは『発生防止』と『流出防止』の両方を掛け合わせて評価するから、もし発生しても後工程や市場に絶対流さない二重の安全網（保証の網）を設計できるんだ。",
        "questionConclusion": "1重の壁は突破されると即市場へ",
        "points": [
          "QAネットワークは「発生防止（作らない）」と「流出防止（流さない）」の2軸で各工程の弱点を洗い出す。",
          "不良モードごとに「どの工程で防ぎ、どの工程で止めるか」をマトリックスで管理することで、市場流出リスクを最小化できる。"
        ],
        "questionFigure": {
          "asset": "qa-network-q2",
          "alt": "発生させなければ流出もしない！"
        },
        "answerFigure": {
          "asset": "qa-network-a2",
          "alt": "発生×流出の二重の網！　発生防止と流出防止の2軸で守る"
        }
      }
    ],
    "quizzes": [
      {
        "question": "QAネットワークにおいて、各工程の品質保証レベルを評価する2つの軸の組み合わせとして正しいものはどれか。",
        "choices": [
          "発生防止と流出防止",
          "生産速度と設備稼働率",
          "検査人数と作業標準書のページ数"
        ],
        "answerIndex": 0,
        "explanation": "QAネットワークは「不良を発生させない度合い（発生防止）」と「発生しても後工程へ流さない度合い（流出防止）」の2軸で保証の網目を評価します。"
      },
      {
        "question": "QAネットワークの評価において、最も保証ランクが高い対策として適切なものはどれか。",
        "choices": [
          "朝礼で作業者に注意喚起を行い、ベテラン作業者による目視確認を徹底する",
          "部品の向きが違うとそもそも組み付けられない治具や自動停止センサーを導入する",
          "不良が発生した際の手直しマニュアルを整備し、出荷前検査の人員を増やす"
        ],
        "answerIndex": 1,
        "explanation": "人の注意力や目視に頼る対策はヒューマンエラーを防ぎきれないため低ランクとなり、物理的にミスを起こせない・自動検知できる仕組みが高ランクと評価されます。"
      }
    ],
    "related": {
      "prerequisites": [
        "quality-assurance-system"
      ],
      "extensions": [
        "term-046"
      ]
    }
  }
};
