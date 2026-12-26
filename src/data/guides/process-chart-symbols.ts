export default {
  "id": "process-chart-symbols",
  "title": "工程図記号（加工・運搬・検査・停滞）",
  "href": "/guides/engineer/process-chart-symbols",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 178,
  "summary": "工程図記号（JIS Z 8206）は、製造や業務の流れを「加工（○）・運搬（小○/矢印）・検査（□/◇）・停滞（D/▽）」の基本記号で表し、付加価値とムダを一目で区別する図示ルールです。",
  "unified_group": "作業管理・IE・レイアウト",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Process Chart Symbols (JIS Z 8206)"
    ]
  },
  "related": [
    {
      "id": "method-study",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "material-handling",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "vsm",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-023",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "製品に付加価値を生むのは原則として「加工」だけであり、運搬・停滞・検査は極力減らす・短くする対象として着目する。",
      "停滞は一時的な待ちを示す「滞留（D）」と計画的な保管を示す「貯蔵（▽）」に分けて記録し、仕掛品の滞留箇所を炙り出す。",
      "工程分析表に距離・時間・人数を併記することで、レイアウト変更や工程統合の改善効果を定量的に示せる。"
    ],
    "dialogue": {
      "kyu": "工場の流れを文章でメモするのと、工程図記号で描くのは何がそんなに違うんだキュ？",
      "ai": "記号で並べると、付加価値を生む『加工（○）』よりも『運搬』や『滞留（D）』がどれだけ多いか一目で丸裸になるピヨ！改善すべきムダの塊を誰でも共通言語で見つけられるピヨ。"
    },
    "birdEyeTakeaway": "工程図記号は加工・運搬・検査・停滞を共通記号で見える化し、付加価値を生まない運搬と滞留の削減ポイントを一目で示す。",
    "certifications": [
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "工程図記号（JIS Z 8206）を用いて工程分析を行う際の改善の着眼点として、最も適切なものはどれか？",
    "choices": [
      "付加価値を生む加工以外の運搬・停滞・検査の回数や距離・時間を洗い出し、排除や短縮を検討する",
      "滞留や運搬の記号が増えるほど丁寧な工程と評価し、加工の回数を増やすことを目指す",
      "工程図記号は人によって自由に創作し、社内でも定義を統一しない"
    ],
    "explanation": "工程図記号では加工以外（運搬・停滞・検査）をムダやコスト要因として可視化し、ECRSで削減・短縮を図ります。",
    "answerIndex": 0
  }
};
