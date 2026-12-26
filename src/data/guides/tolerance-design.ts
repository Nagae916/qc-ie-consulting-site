export default {
  "id": "tolerance-design",
  "title": "許容差設計（公差設計）",
  "href": "/guides/qc/tolerance-design",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 130,
  "summary": "許容差設計（公差設計）は、パラメータ設計で最適条件を決めた後になお残るばらつきに対し、部品の公差（許容差）をどこまで厳しくすれば製造コスト増と品質損失減の合計が最小になるか設計する手法です。",
  "unified_group": "品質工学（タグチメソッド）",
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
      "Tolerance Design"
    ]
  },
  "related": [
    {
      "id": "robust-design",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "loss-function",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-003",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "conformance-quality",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "むやみに全部品の公差を厳しくすると加工費や部品単価が跳ね上がるため、製品性能への寄与が大きい重要部品に絞って公差を詰める。",
      "品質損失関数を使い、「部品グレードアップによるコスト増」と「市場での品質損失減」のトレードオフを金額で最適化する。",
      "必ずシステム設計→パラメータ設計（ロバスト設計）で低コストにばらつきを抑えた後の最終段階として実施する。"
    ],
    "dialogue": {
      "kyu": "品質を良くしたいから、図面の公差は全部の部品でうんと厳しく指定しておけば安心だキュ！",
      "ai": "全部を厳しくすると加工費も検査費も爆発して売れない値段になっちゃうピヨ！まずパラメータ設計でばらつきにくくしたうえで、性能に効く重要部品だけコストと品質のバランスで公差を決めるのが許容差設計ピヨ。"
    },
    "birdEyeTakeaway": "許容差設計はパラメータ設計の後に実施し、部品コスト増と品質損失減の合計が最小になる合理的な公差を重要部品へ配分する。",
    "certifications": [
      {
        "certId": "qc-kentei"
      },
      {
        "certId": "pe-ie"
      }
    ]
  },
  "quiz": {
    "question": "品質工学における許容差設計（公差設計）の適切な進め方として、最も適切なものはどれか？",
    "choices": [
      "パラメータ設計でロバスト性を高めたうえで、性能への寄与が大きい部品に絞ってコスト増と品質損失減のバランスから公差を決める",
      "パラメータ設計を省略し、最初から全部品の公差を加工限界まで厳しく設定する",
      "部品コストを下げることだけを目的に、品質損失への影響を確認せず公差を無制限に緩める"
    ],
    "explanation": "許容差設計はパラメータ設計の後工程として、重要部品の公差とコスト・品質損失の最適バランスを設計します。",
    "answerIndex": 0
  }
};
