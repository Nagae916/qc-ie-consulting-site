export default {
  "id": "term-087",
  "title": "BCP",
  "featuredOnMap": true,
  "category": "production",
  "summary": "BCPについて、BIA、RTO、代替手段、訓練、BCMを整理し、技術士第二次試験 経営工学部門の答案作成に使える形でまとめます。",
  "domainId": "csr",
  "secondaryDomains": ["logistics"],
  "registeredOn": null,
  "href": "/guides/engineer/bcp",
  "index": {
    "field": "production",
    "theme": "continuity",
    "secondary": [],
    "themeTags": [
      "risk",
      "planning"
    ],
    "processTags": [
      "plan",
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "事業継続計画",
      "Business Continuity Plan",
      "BCP"
    ]
  },
  "related": [
    {
      "id": "term-086",
      "role": "companion",
      "reason": "回復できる供給網にするため、必要な業務と再開手順を具体的に決められます。"
    },
    {
      "id": "term-088",
      "role": "companion",
      "reason": "調達が止まったとき、どの業務から再開するかを供給の依存関係に沿って決められます。"
    },
    {
      "id": "term-089",
      "role": "companion",
      "reason": "サイバー障害などを前提に、出荷を継続する手順や連絡経路を決められます。"
    },
    {
      "id": "term-093",
      "role": "companion",
      "reason": "代わりの調達先へ切り替える条件・手順を、重要業務の継続計画に入れられます。"
    }
  ],
  "platform": {
    "format": "compact",
    "term": "BCP（事業継続計画）",
    "english": "Business Continuity Plan",
    "plainSummary": "自然災害、感染症、サイバー攻撃、サプライチェーン寸断などの緊急事態が発生した際、中核事業への損害を最小限に抑え、目標時間内に事業を継続・復旧させるための行動計画と体制。",
    "formalDefinition": "自然災害、感染症、サイバー攻撃、サプライチェーン寸断などの緊急事態が発生した際、中核事業への損害を最小限に抑え、目標時間内に事業を継続・復旧させるための行動計画と体制（Business Continuity Plan）。",
    "definitionComparisons": [
      [
        "BIA（事業影響度分析）",
        "止まると経営に致命的な影響が出る中核業務を洗い出す分析"
      ],
      [
        "RTO（目標復旧時間）",
        "業務停止からいつまでに復旧させるかの目標ライン"
      ],
      [
        "RPO（目標復旧時点）",
        "データや記録をどの時点の状態まで戻すかの目標ライン"
      ]
    ],
    "certifications": [],
    "diagram": {
      "kind": "illustration",
      "lead": "復旧カーブ比較図",
      "asset": "bcp-recovery",
      "alt": "BCPあり：初動の落ち込みを抑え、RTO（目標復旧時間）以内に最低限の操業レベルへ回復。BCPなし：復旧が長期化し、許容限界を下回って顧客離反・事業継続危機に陥る。"
    },
    "dialogue": [
      {
        "perspective": "視点1：現場・オペレーションの目線",
        "cueQuestion": "BCPって、避難訓練や備蓄リストをまとめた防災マニュアルのことキュ？うちにも地震対応マニュアルがあるから、それで十分じゃないのかキュ。",
        "aiAnswer": "防災は「命と安全を守る初動」、BCPは「そのあと仕事をどう戻すか」の計画ピヨ！避難が終わったあと、誰が指揮をとり、どの工場や取引先に代替生産を頼むかまで決めておくのがBCPの役割ピヨ。",
        "points": [
          "人命最優先の初動（防災）は前提条件です。その上で、顧客への供給責任や資金繰りを守るための「事業復旧の段取り」を具体化したものがBCPです。"
        ]
      },
      {
        "perspective": "視点2：経営・SCMの目線",
        "cueQuestion": "じゃあ、全製品・全部門をすぐ元通りにする完璧な手順書を作れば安心キュ？抜け漏れがない方がちゃんとして見えるキュ。",
        "aiAnswer": "緊急時は人もモノも足りないから、「何を優先して戻すか」を絞るのが肝ピヨ！事業影響度分析で主力製品やボトルネック工程を特定し、目標復旧時間内に最小限の操業を取り戻す設計にするからこそ現場で動くピヨ。",
        "points": [
          "BCPは作って棚にしまうと機能しません。定期的な机上訓練や、サプライヤー変更・システム更新に合わせた見直しを回すことで、組織のレジリエンスが実力として定着します。"
        ]
      }
    ],
    "practice": [
      "サプライチェーン寸断への備え：単一調達に依存する重要部品を洗い出し、==代替サプライヤー認定や安全在庫の配置基準==を平時に決めておく。",
      "IT・生産システムの復旧設計：基幹システムや生産管理データが停止した際のRTO・RPOを定め、==オフラインバックアップと復旧手順==を訓練する。",
      "顧客信頼・技術士論文での説明：大手取引先からのBCP監査対応や、技術士試験（危機管理・サプライチェーン強靭化）で==実効性のある継続体制==を論じる軸として活用する。"
    ],
    "practiceAnchors": [
      null,
      "disruption"
    ],
    "quizzes": [
      {
        "question": "製造業で実効性の高いBCPを策定する際、最初に取り組むべきアプローチとして最も適切なものはどれですか。",
        "choices": [
          "止まると経営への打撃が大きい中核業務を特定し、優先して復旧する目標時間を決める",
          "すべての部門と全製品ラインを同じタイミングで完全復旧させる詳細な手順書を作る",
          "防災備蓄品リストと避難経路図を整備し、全社で年一回の避難訓練を実施する"
        ],
        "answerIndex": 0,
        "explanation": "緊急時は人員も設備も限られるため、全業務の同時復旧は現実的ではありません。まず事業影響度分析で中核業務を見極め、優先順位と目標復旧時間を設定することがBCP策定の出発点です。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "リスクマネジメント",
            "termId": "risk-management"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "BCP（事業継続計画）",
            "termId": "term-087"
          },
          {
            "label": "レジリエンス",
            "termId": "term-086"
          },
          {
            "label": "SCMリスク",
            "termId": "term-088"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "SCM（サプライチェーンマネジメント）",
            "termId": "term-020"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "サプライチェーン強靭化",
            "termId": "term-093"
          },
          {
            "label": "安全在庫",
            "termId": "safety-stock"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-088"
      ],
      "extensions": [
        "term-086",
        "term-093",
        "safety-stock",
        "term-020"
      ]
    }
  }
};
