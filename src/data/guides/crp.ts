export default {
  "id": "crp",
  "title": "能力所要量計画（CRP）",
  "href": "/guides/engineer/crp",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": [],
  "registeredOn": "2026-12-27",
  "number": 184,
  "summary": "能力所要量計画（CRP）は、MRPで算出された各工程の作業負荷を積み上げ、設備や人員の保有能力と突き合わせて過不足を調整する負荷計画手法です。",
  "unified_group": "生産計画・工程管理（MRP/TOC）",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Capacity Requirements Planning"
    ]
  },
  "related": [
    {
      "id": "term-019",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "mps",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-049",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-100",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "MRPは「能力無限」を前提に所要量を計算するため、CRPで現実の設備・人員キャパシティとの整合をとる。",
      "負荷が能力を超える工程には、残業・外注・工程変更・生産時期の前倒しなどで山崩しを行う。",
      "逆に能力が余る工程は、多能工の応援配置や段取り改善に充てて工場全体の稼働バランスを整える。"
    ],
    "dialogue": {
      "kyu": "MRPで計算した納期どおりに作ればいいはずなのに、なんで工場がパンクするんだキュ？",
      "ai": "MRPは基本的に設備や人員の能力上限を考えずに日程を並べるからピヨ。CRPで工程ごとの負荷と保有能力を突き合わせて、実行可能な計画へ調整するひと手間が不可欠ピヨ。"
    },
    "birdEyeTakeaway": "能力所要量計画（CRP）はMRPの負荷と現場の保有能力を照合し、無理のない実行可能な生産計画へ整える検証ステップ。",
    "certifications": [
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "MRPとあわせて能力所要量計画（CRP）を実施する主な目的として、最も適切なものはどれか？",
    "choices": [
      "各工程の必要負荷と設備・人員の保有能力を照合し、過負荷や遊休を事前に調整すること",
      "製品に使う部品の階層構造を整理し、設計図面から部品表を作成すること",
      "顧客からのクレーム内容を分類し、品質保証部門の監査計画を立案すること"
    ],
    "explanation": "CRPはMRPで展開されたオーダに対し、現場の能力制約と突き合わせて実行可能性を検証・調整します。",
    "answerIndex": 0
  }
};
