export default {
  "id": "mps",
  "title": "基準生産計画（MPS）",
  "href": "/guides/engineer/mps",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": [],
  "registeredOn": "2026-12-27",
  "number": 183,
  "summary": "基準生産計画（MPS）は、受注情報や需要予測をもとに「どの最終製品を、いつ、どれだけ生産するか」を週単位などで具体化した中日程レベルの生産計画です。",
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
      "Master Production Schedule"
    ]
  },
  "related": [
    {
      "id": "term-006",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-019",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "crp",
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
      "経営・販売側の需要計画と工場側の生産能力をすり合わせる要（かなめ）の計画として機能する。",
      "MPSで決めた最終製品の数量と納期が、そのままMRP（資材所要量計画）の入力データになる。",
      "直前の急な計画変更を防ぐため、タイムフェンス（計画変更の凍結期間）を設けて現場の混乱を抑える。"
    ],
    "dialogue": {
      "kyu": "MRPがあれば部品の手配は自動計算できるんだから、基準生産計画はざっくりでいいキュ？",
      "ai": "MPSはMRPの出発点だから、ここがブレると部品手配も現場日程も総崩れになるピヨ。販売需要と工場の能力を現実的にすり合わせたMPSを固めることが、安定した生産の土台ピヨ。"
    },
    "birdEyeTakeaway": "基準生産計画（MPS）は最終製品の品目・数量・納期を確定し、MRPと現場日程をつなぐ生産計画の中核。",
    "certifications": [
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "生産計画における基準生産計画（MPS）の役割として、最も適切なものはどれか？",
    "choices": [
      "どの最終製品をいつどれだけ作るかを具体化し、MRPの入力となる基準を確定すること",
      "工場内の各作業者の秒単位の動作手順を定め、作業標準書を作成すること",
      "出荷完了後の売掛金回収スケジュールを管理し、資金繰りを調整すること"
    ],
    "explanation": "MPSは最終製品レベルの生産品目・数量・時期を定め、部品展開（MRP）や能力計画の基準となります。",
    "answerIndex": 0
  }
};
