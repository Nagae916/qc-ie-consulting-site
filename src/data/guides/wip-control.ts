export default {
  "id": "wip-control",
  "title": "仕掛品管理とリトルの法則",
  "href": "/guides/engineer/wip-control",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": [
    "data"
  ],
  "registeredOn": "2026-12-27",
  "number": 188,
  "summary": "仕掛品管理は工程内に滞留する半製品（WIP）を適正水準に抑える管理であり、定常状態で「平均仕掛品数＝スループット×平均リードタイム」が成り立つリトルの法則がその理論的土台になります。",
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
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "WIP Control & Little's Law"
    ]
  },
  "related": [
    {
      "id": "progress-control",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-023",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "kanban",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-024",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "リトルの法則より、生産能力（スループット）が同じなら、仕掛品を増やすほどリードタイムは比例して長くなる。",
      "仕掛品が多すぎると保管スペースの圧迫、品質異常の発見遅れ、設計変更時の廃棄ロス、資金繰り悪化を招く。",
      "かんばん方式やCONWIPのように工程内の仕掛上限を決めることで、リードタイムを短く安定させられる。"
    ],
    "dialogue": {
      "kyu": "現場の手待ちをなくすために、材料をどんどん先に投入して仕掛品を多く持ったほうが早く終わる気がするキュ！",
      "ai": "実は逆で、リトルの法則どおり仕掛品を増やすほどリードタイムは長くなってしまうピヨ。処理能力以上に投入しても工程の前で渋滞するだけだから、仕掛の上限を決めて流すのが鉄則ピヨ。"
    },
    "birdEyeTakeaway": "リトルの法則は「仕掛品を減らすほどリードタイムが短くなる」構造を示しており、工程への過剰投入を抑える仕掛品管理の根拠となる。",
    "certifications": [
      {
        "certId": "biz-career-production"
      },
      {
        "certId": "pe-ie"
      }
    ]
  },
  "quiz": {
    "question": "リトルの法則の考え方に照らし、スループットが一定の工程で仕掛品数を半分に絞った場合に期待される変化はどれか？",
    "choices": [
      "工程を通過する平均リードタイムもおよそ半分に短縮される",
      "工程を通過する平均リードタイムはおよそ二倍に延びる",
      "平均リードタイムは仕掛品数とは無関係なので一切変化しない"
    ],
    "explanation": "リトルの法則では平均仕掛品数はスループットと平均リードタイムの積になるため、スループット一定なら仕掛品を絞るほどリードタイムは短縮されます。",
    "answerIndex": 0
  }
};
