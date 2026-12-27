export default {
  "id": "multiple-regression",
  "title": "重回帰分析と多重共線性（VIF）",
  "href": "/guides/engineer/multiple-regression",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [],
  "registeredOn": "2026-12-27",
  "number": 416,
  "summary": "重回帰分析は、複数の説明変数から1つの目的変数を同時に予測・説明する手法であり、説明変数同士が強く相関して係数の推定が不安定になる現象を多重共線性（マルチコ）と呼び、VIF（分散拡大係数）などで診断します。",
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
      "Multiple Regression & Multicollinearity"
    ]
  },
  "related": [
    {
      "id": "simple-regression",
      "role": "prerequisite",
      "reason": "前提・基礎"
    }
  ],
  "body": {
    "practicalPoints": [
      "説明変数を増やすと通常の決定係数は見かけ上必ず上がるため、変数数のペナルティを考慮した自由度調整済み決定係数やAICでモデルを比較する。",
      "多重共線性が強いと「本来プラスに効く要因の係数がマイナスに出る」など解釈が破綻するため、VIFの確認や相関の高い変数の整理が欠かせない。",
      "変数をむやみに詰め込むと学習データにだけ過剰適合（過学習）し、未知データでの予測精度が落ちる点に注意する。"
    ],
    "dialogue": {
      "kyu": "説明変数は多いほど情報が豊富になるから、現場のセンサーデータを全部まとめて重回帰に入れれば一番正確だキュ？",
      "ai": "似た動きをする変数を一緒に放り込むと多重共線性が起きて、係数の符号が逆転したり予測が不安定になったりするピヨ。VIFで重複を点検し、自由度調整済み決定係数やAICで効く変数を選ぶのがコツピヨ。"
    },
    "birdEyeTakeaway": "重回帰分析は複合要因の影響を同時に捉える強力な手法であり、多重共線性（VIF）の排除と適切な変数選択が精度と解釈性を左右する。",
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
    "question": "重回帰分析で「多重共線性」が発生しているときに起こりやすい問題として、最も適切なものはどれか？",
    "choices": [
      "説明変数同士の強い相関によって回帰係数の推定が不安定になり、符号の逆転など解釈が崩れる",
      "すべての説明変数が完全に独立になり、データのサンプル数が自動的に増加する",
      "目的変数が必ず定数になり、グラフが描けなくなる"
    ],
    "explanation": "説明変数同士が強く相関する多重共線性があると、回帰係数の標準誤差が大きくなり、推定値や符号が不安定になります。",
    "answerIndex": 0
  }
};
