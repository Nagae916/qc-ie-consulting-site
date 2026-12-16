export default {
  "id": "term-052",
  "featuredOnMap": true,
  "title": "QC七つ道具",
  "category": "quality",
  "summary": "QC七つ道具を、現状把握、要因分析、品質改善、効果確認の観点から整理します。",
  "domainId": "data",
  "secondaryDomains": ["design-qa"],
  "registeredOn": null,
  "href": "/guides/engineer/qc-seven-tools",
  "index": {
    "field": "quality",
    "theme": "process",
    "secondary": [],
    "themeTags": [
      "methods"
    ],
    "processTags": [
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "入門",
    "aliases": []
  },
  "related": [
    {
      "id": "term-007",
      "role": "companion",
      "reason": "工程で見つけた差を、種類別の件数や要因の図で整理して調査できます。"
    },
    {
      "id": "term-008",
      "role": "companion",
      "reason": "時系列の異常を見る管理図と、多い不良を絞るパレート図などを使い分けられます。"
    },
    {
      "id": "term-054",
      "role": "companion",
      "reason": "ばらつきの分布を図で見て、工程能力の数値だけでは隠れる偏りを調べられます。"
    },
    {
      "id": "term-015",
      "role": "companion",
      "reason": "不適合の重点を図で絞ると、原因の対策と効果確認へ進めます。"
    }
  ],
  "quiz": {
    "question": "発生種類ごとの不良件数を多い順に示し、重点対象を選ぶのに向く図は？",
    "choices": [
      "散布図",
      "パレート図",
      "管理図"
    ],
    "answerIndex": 1,
    "explanation": "パレート図は分類ごとの量を大きい順に並べ、どこから手を付けるかを決めるのに向きます。"
  },
  "platform": {
    "format": "compact",
    "term": "QC七つ道具",
    "english": "QC Seven Tools",
    "plainSummary": "QC七つ道具を、現状把握、要因分析、品質改善、効果確認の観点から整理します。",
    "formalDefinition": "製造現場や業務プロセスで発生する数値データを整理・可視化し、問題点の発見や原因究明を客観的に進めるための7つの基本統計・図解ツール（QC Seven Tools）。",
    "definitionComparisons": [
      [
        "7つの道具一覧",
        "①パレート図（重点指向）、②特性要因図（魚の骨・原因整理）、③ヒストグラム（ばらつき分布）、④散布図（2変数の相関）、⑤管理図（時系列の異常監視）、⑥チェックシート（データ収集・記録）、⑦層別／グラフ（条件ごとの切り分け）。"
      ]
    ],
    "certifications": [],
    "diagram": {
      "kind": "illustration",
      "asset": "qc-seven-tools",
      "lead": "集める → 絞る → 掘る → 見張る",
      "alt": "集める：チェックシート・層別、絞る：パレート図・ヒストグラム、掘る：特性要因図・散布図、見張る：管理図"
    },
    "dialogue": [
      {
        "perspective": "視点1：現場・問題解決の目線",
        "cueQuestion": "QC七つ道具って、名前を7つ全部暗記するだけの試験用語じゃないのかキュ？\n現場のトラブル対応で、どれから使えばいいかいつも迷うキュ。",
        "aiAnswer": "7つは「集める→絞る→掘る→見張る」の順番で使い分ける道具箱ピヨ！\nまずチェックシートで事実を集め、パレート図で一番大きい不良に絞り、特性要因図で原因を洗い出して、対策後は管理図で再発を見張る流れピヨ。",
        "points": [
          "全部を毎回使う必要はありません。「今知りたいのは重要度か、原因か、ばらつきか」という目的に合わせて1〜2個選ぶのが実務のコツです。"
        ]
      },
      {
        "perspective": "視点2：データ活用・マネジメントの目線",
        "cueQuestion": "AIや高度な統計ソフトがある時代なのに、いまさら昔ながらの7つ道具を使う意味はあるのかキュ？\nもっと難しい手法を使った方がすごそうに見えるキュ。",
        "aiAnswer": "現場の全員が30秒で同じ事実を見て話し合える「共通言語」だから、今でも最強ピヨ！\nどんな高度な分析も、元データのチェックシートや層別が雑だと外れるピヨ。基本の7つ道具で事実を揃える力がDXの土台になるピヨ。",
        "points": [
          "数値データを扱う「QC七つ道具」に対し、言葉・企画・複雑な計画を整理するのが「新QC七つ道具」です。目的に応じて使い分けましょう。"
        ]
      }
    ],
    "practice": [
      "不良・クレームの重点対策：チェックシートとパレート図で「==上位2割の主要不良==」を特定し、改善工数を集中投下する。",
      "原因究明と層別検証：特性要因図で4M（人・機械・材料・方法）の仮説を広げ、==層別・散布図・ヒストグラム==で真因を裏づける。",
      "改善の定着と標準化：対策後の工程安定性を==管理図とヒストグラムで継続監視==し、元に戻らない仕組みを維持する。"
    ],
    "quizzes": [
      {
        "question": "複数の不良項目が発生している現場で、まず最優先で取り組むべき影響の大きい不良を絞り込むのに最も適した道具はどれですか。",
        "choices": [
          "パレート図",
          "散布図",
          "特性要因図"
        ],
        "answerIndex": 0,
        "explanation": "パレート図は項目を件数や損失額の大きい順に並べて累積比率を示すため、限られた資源で最も効果の大きい重点テーマを絞り込むのに最適です。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "標準化",
            "termId": "term-045"
          },
          {
            "label": "データ品質",
            "termId": "term-090"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "QC七つ道具",
            "termId": "term-052"
          },
          {
            "label": "管理図",
            "termId": "term-008"
          },
          {
            "label": "新QC七つ道具",
            "termId": "term-053"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "工程能力",
            "termId": "term-054"
          },
          {
            "label": "なぜなぜ分析",
            "termId": "five-whys"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "仮説検定",
            "termId": "term-017"
          },
          {
            "label": "TQM",
            "termId": "term-255"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-045",
        "term-090"
      ],
      "extensions": [
        "term-054",
        "five-whys",
        "term-017",
        "term-255"
      ]
    }
  }
};
