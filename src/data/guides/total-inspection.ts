export default {
  "id": "total-inspection",
  "title": "全数検査",
  "href": "/guides/qc/total-inspection",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 131,
  "summary": "全数検査は、対象となるロットや生産品の1個残らずすべてを検査し、良品と不適合品を選別する検査方式です。",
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
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "100% Inspection"
    ]
  },
  "related": [
    {
      "id": "conformance-quality",
      "role": "prerequisite",
      "reason": "前提・基礎"
    }
  ],
  "body": {
    "practicalPoints": [
      "重要保安部品など1個の不適合品も市場へ流せない場合や、センサー・画像検査機による自動検査が可能な工程に適している。",
      "人の目視による全数検査は疲労や単調作業による見逃し（検査ミス）が必ず発生するため、100%保証にはならない点に注意が必要。",
      "破壊検査には適用できず検査コストも高くなるため、上流の工程能力向上とポカヨケで「検査に頼らず良品を作る」体質づくりと併用する。"
    ],
    "dialogue": {
      "kyu": "作業員さんが全員で目視の全数検査をすれば、不良品は絶対に1個も流出しないよねキュ？",
      "ai": "人の目視はどんなに気をつけても疲労や見慣れで見逃しがゼロにならないピヨ！全数検査が必要な重要項目ほど、自動検査機やポカヨケ治具と組み合わせて『見逃さない・作らない仕組み』にするのが鉄則ピヨ。"
    },
    "birdEyeTakeaway": "全数検査は重要保安項目や自動検査工程で威力を発揮するが、目視の限界を踏まえて自動化や上流の工程保証と組み合わせる。",
    "certifications": [
      {
        "certId": "qc-kentei"
      },
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "全数検査を現場で運用する際の考え方として、最も適切なものはどれか？",
    "choices": [
      "重要保安項目や自動検査が可能な工程に適用しつつ、人の目視には見逃しがあるため工程内作り込みやポカヨケも併用する",
      "人が目視で全数検査を行えば、疲労や見落としは一切起きず不適合品の流出は必ずゼロになる",
      "製品を壊して強度を測る破壊試験であっても、原則として全数検査を実施する"
    ],
    "explanation": "全数検査は重要特性や自動検査に適しますが、目視検査の限界と破壊検査の不適合を踏まえ、工程保証との両立が不可欠です。",
    "answerIndex": 0
  }
};
