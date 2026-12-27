export default {
  "id": "fault-tolerant",
  "title": "フォールトトレラント",
  "href": "/guides/qc/fault-tolerant",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 124,
  "summary": "フォールトトレラント（耐故障性設計）は、システムの一部に故障や異常が発生しても、冗長化や代替処理によってシステム全体の機能を止めずに継続稼働させる信頼性設計です。",
  "unified_group": "信頼性・安全設計・FMEA/FTA",
  "index": {
    "field": "quality",
    "theme": "reliability",
    "secondary": [],
    "themeTags": [
      "risk"
    ],
    "processTags": [
      "design",
      "service"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Fault Tolerant"
    ]
  },
  "related": [
    {
      "id": "term-009",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "redundancy-design",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-013",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "故障時に安全側へ停止させる「フェイルセーフ」と対比され、航空機・サーバー・基幹制御など停止自体が許されない分野で重視される。",
      "多重化（並列冗長）や多数決論理、故障部位の自動切り離し（フェイルソフト）によってサービス継続性を確保する。",
      "冗長系そのものが待機中に故障している「潜在故障」を防ぐため、定期的な切り替え診断や状態監視とセットで運用する。"
    ],
    "dialogue": {
      "kyu": "異常が起きたら機械をすぐ止めるフェイルセーフと、フォールトトレラントはどう違うんだキュ？",
      "ai": "フェイルセーフは『安全に止める』設計、フォールトトレラントは『一部が壊れても止めずに動き続ける』設計ピヨ！航空機や医療・基幹システムのように止まると困る場面で力を発揮するピヨ。"
    },
    "birdEyeTakeaway": "フォールトトレラントは一部故障時でも冗長化や縮退運転で機能を継続させる設計であり、安全停止のフェイルセーフと使い分ける。",
    "certifications": [
      {
        "certId": "pe-ie"
      },
      {
        "certId": "it-passport"
      }
    ]
  },
  "quiz": {
    "question": "信頼性設計における「フォールトトレラント」の考え方として、最も適切なものはどれか？",
    "choices": [
      "構成要素の一部が故障しても、冗長化や代替経路によりシステム全体の機能を継続稼働させる",
      "異常を検知した瞬間にすべての電源と機能を即時遮断し、完全停止させることだけを目指す",
      "作業者の誤操作を防ぐため、コネクタの形状を変えて逆差しできないようにする"
    ],
    "explanation": "フォールトトレラントは故障への耐性を備え、システム全体の稼働を継続させる信頼性設計です。",
    "answerIndex": 0
  }
};
