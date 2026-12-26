export default {
  "id": "robust-design",
  "title": "ロバスト設計（パラメータ設計）",
  "href": "/guides/qc/robust-design",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 127,
  "summary": "ロバスト設計（パラメータ設計）は、温度変化・経年劣化・部品のばらつきといった制御できない誤差因子（ノイズ）があっても、製品機能のばらつきが最小になる制御因子の組み合わせを選ぶ品質工学の手法です。",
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
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Robust Design / Parameter Design"
    ]
  },
  "related": [
    {
      "id": "term-076",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "sn-ratio",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "loss-function",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "ノイズそのものを高価な材料や厳格な公差で封じ込めるのではなく、ノイズの影響を受けにくい「鈍感な設計条件」を探す点が革新的。",
      "直交表に制御因子（内側）と誤差因子（外側）を割り付け、SN比（ばらつきにくさ）と感度（狙い値合わせ）の2段階設計を行う。",
      "コストを上げずに品質の安定性と市場での信頼性を飛躍的に高められるため、製品開発の上流で威力を発揮する。"
    ],
    "dialogue": {
      "kyu": "温度や湿度の影響で製品がばらつくなら、高級な高精度部品に変えるしか方法がないのかキュ？",
      "ai": "高い部品に頼る前に『ロバスト設計』の出番ピヨ！環境変化や部品ばらつき（ノイズ）があっても性能が揺れにくい設計パラメータの組み合わせを見つければ、低コストのまま頑丈な品質を作れるピヨ。"
    },
    "birdEyeTakeaway": "ロバスト設計は高価な部品に頼らず、誤差因子（ノイズ）に鈍感な制御因子の組み合わせを選ぶことで低コストと高品質を両立する。",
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
    "question": "品質工学におけるロバスト設計（パラメータ設計）の核心的な考え方として、最も適切なものはどれか？",
    "choices": [
      "環境変化や部品ばらつきなどのノイズを取り除くのではなく、ノイズの影響を受けにくい制御因子の条件を選ぶ",
      "設計パラメータは固定したまま、すべての部品を最高価格の特注高精度品へ置き換える",
      "試作実験ではノイズ条件を一切与えず、理想的な室温環境での平均値だけを比較する"
    ],
    "explanation": "パラメータ設計はノイズに対して鈍感な安定領域を探し出し、コストを抑えながら高いロバスト性を実現します。",
    "answerIndex": 0
  }
};
