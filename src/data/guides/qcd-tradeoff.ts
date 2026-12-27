export default {
  "id": "qcd-tradeoff",
  "title": "QCD（品質・コスト・納期）のトレードオフ",
  "href": "/guides/engineer/qcd-tradeoff",
  "category": "production",
  "domainId": "management",
  "secondaryDomains": [],
  "registeredOn": "2026-12-27",
  "number": 288,
  "summary": "QCD（Quality：品質、Cost：コスト、Delivery：納期）のトレードオフは、3要素のうち1つを極端に追い求めると他の要素が悪化しやすい二律背反の関係を指し、現代では安全（S）・環境（E）を加えたQCDSEでの全体最適が求められます。",
  "unified_group": "経営戦略・KPI・財務",
  "index": {
    "field": "production",
    "theme": "economics",
    "secondary": [],
    "themeTags": [
      "economics"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "QCD Trade-off"
    ]
  },
  "related": [
    {
      "id": "term-006",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-078",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "on-time-delivery-rate",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-064",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "たとえば短納期を急ぐあまり残業や特急輸送を増やせばコストが上がり、確認を省けば品質低下や安全リスクを招く。",
      "部門ごとに個別最適で動くと（製造はコスト重視、営業は納期重視、品保は品質重視）、組織全体のパフォーマンスが崩れやすい。",
      "単なる妥協点探しにとどめず、段取改善や設計標準化といった技術的ブレイクスルーによってトレードオフの壁自体を押し上げる視点が重要。"
    ],
    "dialogue": {
      "kyu": "品質もコストも納期も、全部まとめて一番良くすればいいだけじゃないのかキュ？",
      "ai": "理想はそうだけど、同じやり方のまま1つだけ伸ばすと他にしわ寄せが出るのがトレードオフピヨ。まずは安全と品質の最低ラインを守りつつ、工程改善や設計の工夫で3つを同時に底上げする発想が経営工学ピヨ。"
    },
    "birdEyeTakeaway": "QCDのトレードオフは部門間の利害対立を生む基本構造であり、優先順位の合意と技術改善によって全体最適へ導く視点が不可欠。",
    "certifications": [
      {
        "certId": "biz-career-production"
      },
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "製造現場におけるQCD（品質・コスト・納期）のトレードオフへの向き合い方として、最も適切なものはどれか？",
    "choices": [
      "コスト削減だけを最優先し、安全基準や検査工程を現場判断で省略する",
      "要素間の相反関係を前提に優先順位を合意したうえで、標準化や改善により全体最適を目指す",
      "品質・コスト・納期は互いに独立しているため、各部門が他部門を気にせず単独で目標を追う"
    ],
    "explanation": "QCDの相反関係を認識して全体最適の優先順位を揃え、工程改善や設計工夫で水準自体を引き上げるのが基本です。",
    "answerIndex": 1
  }
};
