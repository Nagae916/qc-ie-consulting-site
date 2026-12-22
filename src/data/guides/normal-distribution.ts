export default {
  "id": "normal-distribution",
  "title": "正規分布（標準正規分布・3σ）",
  "href": "/guides/engineer/normal-distribution",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [],
  "registeredOn": "2026-12-22",
  "number": 399,
  "summary": "正規分布（標準正規分布・3σ）は、製造寸法のばらつきなど自然界や現場データで最も頻繁に現れる左右対称の釣り鐘型確率分布であり、平均と標準偏差の2つで形が決まります。",
  "unified_group": "確率分布・信頼性統計",
  "index": {
    "field": "data",
    "theme": "methods",
    "secondary": [],
    "themeTags": [
      "methods"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Normal Distribution"
    ]
  },
  "related": [
    {
      "id": "variance-std-dev",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-008",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-054",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-017",
      "role": "next",
      "reason": "発展"
    }
  ],
  "body": {
    "practicalPoints": [
      "平均を中心に±1σに約68.3%、±2σに約95.4%、±3σに約99.7%のデータが収まる。",
      "異なる平均・標準偏差のデータも「標準化（z値）」すれば共通の標準正規分布表で確率を比べられる。",
      "工程能力指数や管理図の管理限界など、統計的品質管理の多くの手法の基礎になっている。"
    ],
    "dialogue": {
      "kyu": "平均が規格のど真ん中にあれば、標準偏差が大きくても合格率は高いはずだキュ？",
      "ai": "平均の位置だけでは不十分で、標準偏差（ばらつきの広さ）をあわせて『規格幅がσ何個分か』で見る必要があるピヨ！ばらつきが大きいと両側の規格からはみ出してしまうピヨ。"
    },
    "birdEyeTakeaway": "正規分布は平均と標準偏差で面積（確率）が決まり、標準化と3σの目安で規格内率や工程能力を直感的に評価できる。",
    "certifications": [
      {
        "certId": "toukei-2"
      },
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "正規分布の性質を品質管理へ応用する際の考え方として、最も適切なものはどれか？",
    "choices": [
      "平均の位置と標準偏差の大きさの両方を用いて標準化し、規格内に収まる割合や規格外率を評価する",
      "平均が規格の中心に一致していれば、標準偏差がどれだけ大きくても不良は発生しない",
      "左右非対称の偏った分布であっても、常に平均から三標準偏差の範囲にほぼ全データが収まる"
    ],
    "explanation": "規格内率は平均の偏りと標準偏差の両方で決まるため、標準化（z値）によって確率を評価します。",
    "answerIndex": 0
  }
};
