export default {
  "id": "simple-regression",
  "title": "単回帰分析と最小二乗法",
  "href": "/guides/engineer/simple-regression",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [],
  "registeredOn": "2026-12-27",
  "number": 415,
  "summary": "単回帰分析は、1つの説明変数（原因候補）から1つの目的変数（結果）を直線関係で予測・説明する統計手法であり、実測値と予測値のズレ（残差）の二乗和が最小になる直線を求める方法を最小二乗法と呼びます。",
  "unified_group": "SPC（管理図・工程能力）・多変量解析",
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
      "Simple Linear Regression & OLS"
    ]
  },
  "related": [
    {
      "id": "scatter-diagram",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "multiple-regression",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "demand-forecasting",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "散布図で直線関係の有無と外れ値を目視確認してから回帰式を引くことが大前提（曲線関係や外れ値があると誤った直線になる）。",
      "モデルの当てはまり度合いは決定係数（寄与率）で確認しつつ、残差プロットに偏りや周期性が残っていないかを点検する。",
      "データを取った範囲を大きく外れる外挿（予測範囲外への当てはめ）は誤差が急増するため慎重に扱う。"
    ],
    "dialogue": {
      "kyu": "決定係数が高くてきれいな直線が引けたら、もう因果関係が証明されたって言い切っていいキュ？",
      "ai": "直線の当てはまりが良いことと、因果関係があることは別問題ピヨ！まずは散布図で外れ値や曲線がないかを確かめ、現場の物理メカニズムと照らし合わせて解釈するのが実務の鉄則ピヨ。"
    },
    "birdEyeTakeaway": "単回帰分析は最小二乗法で1対1の直線関係を数式化し、散布図確認・残差診断・適用範囲の見極めとセットで予測や要因把握に活かす手法。",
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
    "question": "単回帰分析を実務データへ適用する際の注意点として、最も適切なものはどれか？",
    "choices": [
      "散布図でデータの形状や外れ値を確認し、残差の偏りや観測範囲外への外挿に注意して解釈する",
      "散布図は一切見ず、決定係数が高ければ観測範囲を大きく超えた将来値も無条件に予測できる",
      "説明変数と目的変数の関係が明らかなU字型であっても、必ずそのまま直線式を当てはめる"
    ],
    "explanation": "単回帰分析では散布図による直線性・外れ値の確認、残差診断、そして外挿への警戒が不可欠です。",
    "answerIndex": 0
  }
};
