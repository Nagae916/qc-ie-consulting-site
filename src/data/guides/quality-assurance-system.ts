export default {
  "id": "quality-assurance-system",
  "title": "品質保証体系図",
  "href": "/guides/engineer/quality-assurance-system",
  "category": "quality",
  "domainId": "design-qa",
  "registeredOn": "2026-12-07",
  "number": 106,
  "summary": "工場の出口で不良品を取り除くだけでなく、「設計・調達・製造・検査のバトンリレー全体で不良を生まない仕組み」を1枚の地図にしたもの。",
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
      "Quality Assurance System Diagram"
    ]
  },
  "related": [
    {
      "id": "term-003",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "qa-network",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-042",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "initial-flow-control",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "品質保証体系図",
    "english": "Quality Assurance System Diagram",
    "formalDefinition": "企画・設計から購買・製造・検査・出荷・アフターサービスに至る製品ライフサイクルの全工程において、「どの部門が、どの段階で、何の基準で品質を確認・保証するか」を一覧化した全体設計図。",
    "definitionSource": "品質管理検定（QC検定）公式テキスト・JIS Q 9000（品質マネジメントシステムの基本）のプロセスアプローチ概念に基づく。",
    "plainSummary": "工場の出口で不良品を取り除くだけでなく、「設計・調達・製造・検査のバトンリレー全体で不良を生まない仕組み」を1枚の地図にしたもの。誰がどこで品質の番人になるかが一目でわかります。",
    "certifications": [
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "quality-assurance-system-concept",
      "lead": "品質保証体系図"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "設計品質",
            "href": "/guides/engineer/qfd#design-quality"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "QAネットワーク",
            "href": "/guides/engineer/qa-network"
          },
          {
            "label": "プロセスアプローチ",
            "href": "/guides/engineer/process-approach"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "初期流動管理",
            "href": "/guides/engineer/initial-flow-control"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「検査を厳しくすれば品質保証は万全」の落とし穴",
        "cueQuestion": "出荷前の最終検査を2重・3重に厳しくすれば、不良品は外に出ないから品質保証は完璧だよね？",
        "aiAnswer": "それは『結果の保証』頼みだね。出荷検査で見つかった不良は、すでに材料費も加工費もかけた後だから大赤字になるし、見落とし（検査漏れ）もゼロにはならない。品質保証体系図で上流の設計や製造段階に『プロセス保証』の関門を置くからこそ、不良を作らない体質になるんだよ。",
        "questionConclusion": "出口検査だけでは手戻り地獄",
        "points": [
          "出荷検査だけで不良を弾く「結果の保証」は、廃棄ロス・手直しコストと流出リスクが残る。",
          "品質保証体系図は、企画から市場まで全工程で品質を作り込む「プロセス保証」の設計図。"
        ],
        "questionFigure": {
          "asset": "quality-assurance-system-q1",
          "alt": "出口で全部止めればOK！"
        },
        "answerFigure": {
          "asset": "quality-assurance-system-a1",
          "alt": "上流で止めればロス激減！　検査で選ぶな、工程で作り込め"
        }
      },
      {
        "perspective": "視点2：「品質保証部の仕事」ではなく全社の責任分担表",
        "cueQuestion": "品質保証体系図って、品質保証部が自分たちの作業手順をまとめるための資料でしょ？",
        "aiAnswer": "逆だよ！品質は設計・購買・製造・営業など全部門の連携で決まる。体系図は、縦割りの部門間に落ちやすい『責任の隙間』をなくし、どの会議体（DRや初期流動会議）でバトンを渡すかを全社で合意するための地図なんだ。",
        "questionConclusion": "部門任せでは隙間から漏れる",
        "points": [
          "品質保証体系図は、全部門の役割と工程間の引き継ぎ基準（インプット／アウトプット）を明確にする。",
          "部門間の「誰かが確認したはず」という責任の空白を防ぐことで、品質トラブルの未然防止につながる。"
        ],
        "questionFigure": {
          "asset": "quality-assurance-system-q2",
          "alt": "品質は品保部にお任せ！"
        },
        "answerFigure": {
          "asset": "quality-assurance-system-a2",
          "alt": "全部門のバトンを可視化！　部門の隙間を関門でつなぐ"
        }
      }
    ],
    "quizzes": [
      {
        "question": "品質保証体系図が重視する考え方として、最も適切なものはどれか。",
        "choices": [
          "出荷前の全数検査を強化し、不良品を市場へ出さない「結果の保証」を徹底する",
          "企画・設計から製造・市場まで全工程で品質を作り込む「プロセス保証」を体系化する",
          "品質保証部門の検査員を増員し、他部門の品質確認作業をすべて品保部へ集約する"
        ],
        "answerIndex": 1,
        "explanation": "品質保証体系図は、最終検査頼みの「結果の保証」から脱却し、全部門・全工程で不良を生まない「プロセス保証」の役割分担と関門を一覧化する仕組みです。"
      },
      {
        "question": "品質保証体系図を全社で運用する主な目的として、最も適切なものはどれか。",
        "choices": [
          "各部門の責任範囲と工程間の引き継ぎ基準を明確にし、保証の抜け漏れを防ぐ",
          "現場の作業手順を秒単位で細分化し、作業者ごとの生産スピードを競わせる",
          "過去のクレーム件数を部門別に集計し、不良を出した担当者の評価を減点する"
        ],
        "answerIndex": 0,
        "explanation": "品質トラブルの多くは部門の境界（設計から製造への引き継ぎなど）で起きます。体系図によって役割と確認関門を全社共有することで、抜け漏れを防ぎます。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-003"
      ],
      "extensions": [
        "qa-network",
        "term-042",
        "initial-flow-control"
      ]
    }
  }
};
