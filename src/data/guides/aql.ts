export default {
  "id": "aql",
  "title": "AQL（合格品質限界）",
  "href": "/guides/qc/aql",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [],
  "registeredOn": "2026-12-27",
  "number": 134,
  "summary": "AQL（合格品質限界）は、連続したロットを検査する際に、工程平均として許容できる不適合品率の上限を示す基準値であり、JIS Z 9015などの調整型抜取検査で用いられます。",
  "unified_group": "検査・計測管理",
  "index": {
    "field": "quality",
    "theme": "process",
    "secondary": [],
    "themeTags": [
      "qms",
      "methods"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Acceptable Quality Limit"
    ]
  },
  "related": [
    {
      "id": "sampling-inspection",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "oc-curve",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "producer-consumer-risk",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "AQLは「これ以下なら合格を期待してよい工程平均の目安」であり、出荷品の不良率を保証する上限ではない。",
      "重要欠点・重欠点・軽欠点のように欠点の重大度に応じて異なるAQL値を設定し、取引先と事前に合意する。",
      "連続合格が続けばゆるい検査へ、不合格が続けばきつい検査へ切り替える調整ルールと組み合わせて運用する。"
    ],
    "dialogue": {
      "kyu": "AQLを1%で契約すれば、納入されるロットの不良率は絶対に1%以下になるってことだキュ？",
      "ai": "そこが勘違いしやすいポイントピヨ！AQLはあくまで連続生産における工程平均の許容目安であって、個々のロットに1%を超える不良が絶対に混ざらない保証ではないピヨ。"
    },
    "birdEyeTakeaway": "AQLは調整型抜取検査で工程平均の許容水準を合意する基準値であり、個々のロットの不良率上限を保証する数値ではない。",
    "certifications": [
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "抜取検査で用いるAQL（合格品質限界）の位置づけとして、最も適切なものはどれか？",
    "choices": [
      "連続したロットの検査において、工程平均として許容できる水準を取引当事者間で合意する基準値",
      "すべての出荷ロットで絶対に超えてはならない、個々のロットの最大不良率の保証値",
      "検査コストを最小にするために、現場の検査員が日ごとに自由に変更できる目標値"
    ],
    "explanation": "AQLはJIS Z 9015などの調整型抜取検査で、満足できる工程平均の上限として合意する基準値です。",
    "answerIndex": 0
  }
};
