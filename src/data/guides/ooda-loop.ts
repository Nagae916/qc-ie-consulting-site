export default {
  "id": "ooda-loop",
  "title": "OODAループ",
  "href": "/guides/engineer/ooda-loop",
  "category": "quality",
  "domainId": "management",
  "registeredOn": "2026-12-07",
  "number": 260,
  "summary": "じっくり計画（P）を練ってから動くPDCAに対し、OODAは「まず目の前の現実を見る（観察）→ 意味を読み解く（判断）→ 即決める→ 即動く！」という臨機応変のループ。",
  "unified_group": "TQM・品質経営・ISO",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "plan"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "OODA Loop"
    ]
  },
  "related": [
    {
      "id": "pdca-vs-sdca",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "term-086",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "OODAループ",
    "english": "OODA Loop",
    "formalDefinition": "変化が激しく先の見通しが立ちにくい環境において、Observe（観察）→ Orient（状況判断・方向づけ）→ Decide（意思決定）→ Act（行動）の4ステップを高速に回し、素早く適応する意思決定フレームワーク。",
    "definitionSource": "ジョン・ボイド（米国空軍大佐）の意思決定理論・中小企業診断士／技術士領域の経営戦略・危機管理フレームワークに基づく。",
    "plainSummary": "じっくり計画（P）を練ってから動くPDCAに対し、OODAは「まず目の前の現実を見る（観察）→ 意味を読み解く（判断）→ 即決める→ 即動く！」という臨機応変のループ。災害対応や変化の速い市場で威力を発揮します。",
    "certifications": [
      { "certId": "sme-consultant" },
      { "certId": "pe-ie" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "ooda-loop-concept",
      "lead": "OODAループ"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "PDCAサイクルとSDCAサイクル",
            "href": "/guides/engineer/pdca-vs-sdca"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "ウォーターフォールとアジャイル開発（将来接続予定）"
          },
          {
            "label": "レジリエンス",
            "href": "/guides/engineer/resilience"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「PDCAは時代遅れだから全部OODAにすべき」の誤解",
        "cueQuestion": "今の時代は変化が速いんだから、計画から入るPDCAはもう古い！工場の品質管理も全部OODAループに切り替えよう！",
        "aiAnswer": "使い分けが大事だよ！製造ラインの歩留まり改善や品質の安定化みたいに、再現性と手順が命の領域ではPDCA・SDCAが最強。一方、サプライチェーン寸断や緊急トラブル、新規事業の仮説検証みたいに『計画の前提がすぐ崩れる場面』でOODAが輝くんだ。",
        "questionConclusion": "定常工程のアドリブは品質を壊す",
        "points": [
          "PDCAは「計画と検証による再現性・品質向上」、OODAは「観察と即断による不確実性・スピード対応」に強みがある。",
          "どちらが上位ではなく、平時の改善はPDCA、有事・急変時はOODAと使い分けるのが実務の鉄則。"
        ],
        "questionFigure": {
          "asset": "ooda-loop-q1",
          "alt": "計画なんて捨てて即行動だ！"
        },
        "answerFigure": {
          "asset": "ooda-loop-a1",
          "alt": "安定はPDCA、急変はOODA！　代替ではなく状況に応じた使い分け"
        }
      },
      {
        "perspective": "視点2：OODAの心臓部は「Act（速さ）」ではなく「Orient（状況判断）」",
        "cueQuestion": "OODAループって、とにかく考えずにすぐ動く（Act）ことが一番大事なんだよね？",
        "aiAnswer": "スピードは大切だけど、OODAの本当の心臓部は2番目の『Orient（状況判断・仮説構築）』なんだ。観察した生データに対して、過去の経験や先入観を一度疑い、『いま何が起きているか』を正しく枠組み直しできるからこそ、的確な即決（Decide）ができるんだよ。",
        "questionConclusion": "見誤ったまま急ぐと逆走する",
        "points": [
          "OODAループは単なる「見切り発車」ではなく、観察（Observe）した事実から状況判断（Orient）を素早く更新することが核心。",
          "前提条件が変わったと気づいた瞬間に、決定（Decide）へ進まず観察や状況判断へ戻れる柔軟性が特徴。"
        ],
        "questionFigure": {
          "asset": "ooda-loop-q2",
          "alt": "考える前にとにかく走れ！"
        },
        "answerFigure": {
          "asset": "ooda-loop-a2",
          "alt": "状況判断の質がスピードを活かす！　核心は先入観を破るOrient"
        }
      }
    ],
    "quizzes": [
      {
        "question": "OODAループの4つのステップの順序として正しいものはどれか。",
        "choices": [
          "観察（Observe）→ 状況判断（Orient）→ 意思決定（Decide）→ 行動（Act）",
          "計画（Plan）→ 観察（Observe）→ 行動（Act）→ 標準化（Standardize）",
          "意思決定（Decide）→ 行動（Act）→ 観察（Observe）→ 状況判断（Orient）"
        ],
        "answerIndex": 0,
        "explanation": "OODAループは、まず現実を観察（Observe）し、状況を解釈・方向づけ（Orient）したうえで、意思決定（Decide）と行動（Act）へ移ります。"
      },
      {
        "question": "PDCAサイクルよりもOODAループが特に有効に機能する場面として、最も適切なものはどれか。",
        "choices": [
          "災害による部品供給停止や競合の急な動きなど、前提条件が刻々と変わる緊急・不確実な局面",
          "すでに標準作業が確立された量産ラインで、歩留まりをじっくり継続改善していく局面",
          "法令で手順が厳密に固定された定期監査を、毎年同じスケジュールで実施する局面"
        ],
        "answerIndex": 0,
        "explanation": "OODAループは事前に完璧な計画を立てにくい不確実・急変環境で、現場の観察から即座に状況を判断し適応する場面に最も適しています。"
      }
    ],
    "related": {
      "prerequisites": [
        "pdca-vs-sdca"
      ],
      "extensions": [
        "term-086"
      ]
    }
  }
};
