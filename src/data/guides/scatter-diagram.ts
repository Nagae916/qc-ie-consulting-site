export default {
  "id": "scatter-diagram",
  "title": "散布図と相関係数",
  "href": "/guides/engineer/scatter-diagram",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [
    "design-qa"
  ],
  "registeredOn": "2026-12-22",
  "number": 395,
  "summary": "散布図と相関係数は、2つの計量データの組を縦軸・横軸に打点して関係の形を視覚的に確認し、直線的な結びつきの強さと向きを数値で表す基本手法です。",
  "unified_group": "記述統計・QC七つ道具",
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
      "Scatter Plot & Correlation Coefficient"
    ]
  },
  "related": [
    {
      "id": "term-052",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "simpsons-paradox",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "散布図で右上がりなら正の相関、右下がりなら負の相関、山型や外れ値の有無も一目で確認できる。",
      "相関係数は直線的な関係の強さを示すが、非線形の関係や外れ値の影響を見抜くには必ず散布図を併用する。",
      "相関関係があっても直ちに因果関係とは言えないため、背景のメカニズムや第3の要因を確認する。"
    ],
    "dialogue": {
      "kyu": "相関係数がゼロに近ければ、2つのデータにはまったく関係がないと言い切れるキュ？",
      "ai": "相関係数の数値だけでは不十分で、必ず散布図の形をあわせて確認する必要があるピヨ！山型のような曲線の関係でも、直線的な相関はゼロ近くになることがあるピヨ。"
    },
    "birdEyeTakeaway": "散布図で関係の形や外れ値を目視確認し、相関係数で直線関係の強さを補完することで誤った判断を防げる。",
    "certifications": [
      {
        "certId": "qc-kentei"
      },
      {
        "certId": "toukei-2"
      }
    ]
  },
  "quiz": {
    "question": "散布図と相関係数を使って2変数の関係を分析する際の注意点として、最も適切なものはどれか？",
    "choices": [
      "相関係数の値だけで判断せず、散布図で非線形の関係や外れ値の有無をあわせて確認する",
      "相関係数が高ければ、必ず一方の変数がもう一方の直接の原因であると断定できる",
      "散布図を描けば数値評価は不要なので、外れ値があってもそのまま結論づけてよい"
    ],
    "explanation": "相関係数は線形関係しか測れず外れ値にも弱いため、必ず散布図とセットで確認します。",
    "answerIndex": 0
  }
};
