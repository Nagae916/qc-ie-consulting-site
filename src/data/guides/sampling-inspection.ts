export default {
  "id": "sampling-inspection",
  "title": "抜取検査",
  "href": "/guides/qc/sampling-inspection",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [
    "data"
  ],
  "registeredOn": "2026-12-27",
  "number": 132,
  "summary": "抜取検査は、ロット全体から統計的な手順で一部のサンプルを抜き取って検査し、その結果からロット全体の合格・不合格を判定する検査方式です。",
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
      "Sampling Inspection"
    ]
  },
  "related": [
    {
      "id": "total-inspection",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "oc-curve",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "aql",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "type1-type2-error",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "破壊検査や大量生産品の検査など、全数検査が物理的・経済的に難しい場面で威力を発揮する。",
      "合否判定の厳しさだけでなく、不適合ロットを突き返すことで供給者側の工程改善を促す役割も持つ。",
      "抜き取るサンプルはロット全体を代表するようランダム（無作為）に採取することが大前提になる。"
    ],
    "dialogue": {
      "kyu": "全部チェックしない抜取検査って、手抜きで不良品を見逃すだけじゃないのかキュ？",
      "ai": "目的に応じて賢く使い分けるのが抜取検査ピヨ。破壊試験や膨大なロットで全数検査は現実的ではないから、統計の力で検査コストを抑えつつロット全体の品質水準を管理するピヨ。"
    },
    "birdEyeTakeaway": "抜取検査は一部のサンプルからロット全体の合否を統計的に判定し、検査負荷を抑えながら品質保証と工程改善を両立させる手法。",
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
    "question": "全数検査ではなく抜取検査を採用するのが特に適している場面として、最も適切なものはどれか？",
    "choices": [
      "強度試験のように検査すると製品が使えなくなる破壊検査や、大量ロットの受入検査を行う場合",
      "人命に直結する重要保安部品で、一個たりとも不適合品の流出を許さない最終確認を行う場合",
      "ロットの品質が不安定で、検査のたびに抜き取り場所を検査員の勘で変えたい場合"
    ],
    "explanation": "破壊検査や大量生産品の検査では全数検査が困難なため、ランダムサンプリングに基づく抜取検査が有効です。",
    "answerIndex": 0
  }
};
