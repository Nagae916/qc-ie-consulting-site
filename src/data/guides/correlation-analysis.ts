export default {
  "id": "correlation-analysis",
  "title": "相関分析",
  "href": "/guides/engineer/correlation-analysis",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [
    "design-qa",
    "production"
  ],
  "registeredOn": "2026-12-21",
  "number": 508,
  "summary": "相関分析を、2変数の直線関係、散布図による確認、因果関係との切り分けの観点から整理します。",
  "unified_group": "記述統計・QC七つ道具",
  "index": {
    "field": "data",
    "theme": "methods",
    "secondary": [
      "quality",
      "production"
    ],
    "themeTags": [
      "methods"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Correlation Analysis"
    ]
  },
  "related": [
    {
      "id": "term-052",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-017",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-055",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "相関分析",
    "english": "Correlation Analysis",
    "plainSummary": "相関分析を、2変数の直線関係、散布図による確認、因果関係との切り分けの観点から整理します。",
    "formalDefinition": "2つの変数の間にどの程度の直線的な関係があるかを、散布図による視覚化と相関係数による数値化で調べる統計手法。",
    "definitionComparisons": [
      [
        "散布図と相関係数",
        "散布図はデータの形・外れ値・層別を目視で確認する図、相関係数は直線的な結びつきの強さと向きを数値化した指標。"
      ],
      [
        "相関関係と因果関係",
        "相関は「一緒に動く関係」を示すだけであり、一方が原因で他方が結果という因果関係を直接証明するものではない。"
      ]
    ],
    "certifications": [
      {
        "certId": "pe-ie"
      },
      {
        "certId": "qc-kentei"
      }
    ],
    "diagram": {
      "kind": "illustration",
      "lead": "同じように見える数値でも、点の並び方を確かめる。",
      "asset": "correlation-analysis",
      "alt": "散布図で正の相関、負の相関、直線に表れない曲線関係を比較。"
    },
    "dialogue": [
      {
        "perspective": "視点1：データ確認の基本目線",
        "cueQuestion": "「相関係数の数値だけ見て『関係あり！』って決めつけるのは危ないキュ！\nまずは散布図を描いて、データの形を目で確かめるのが基本だキュ。」",
        "aiAnswer": "「外れ値が1点あるだけで相関係数が大きく跳ね上がったり、U字型のきれいな曲線関係なのに数値がゼロ近くになったりするピヨ。\n必ず散布図とセットで見るピヨ。」",
        "points": [
          "数値だけを鵜呑みにせず、散布図で外れ値・非線形・層別の必要性を確認します。"
        ]
      },
      {
        "perspective": "視点2：原因究明・現場判断の目線",
        "cueQuestion": "「すごく強い相関が出たんだから、こっちが原因であっちが結果に決まってるキュ！」",
        "aiAnswer": "「別の隠れた要因が両方を動かしている『擬似相関』かもしれないピヨ！\n統計の数字だけで断定せず、現場の物理・化学的な理屈（固有技術）で裏付けを取るピヨ。」",
        "points": [
          "相関は仮説発見の入り口であり、因果の証明には実験や固有技術による検証が必要です。"
        ]
      }
    ],
    "practice": [
      "工程条件の探索：加工温度や圧力と品質特性の散布図を描き、==品質に影響しそうな有力要因==を絞り込む。",
      "代用特性の妥当性確認：官能評価スコアと物理測定値の相関を調べ、==検査指標として使えるか==を検証する。",
      "層別による異常発見：機械号機や材料ロットごとに色分けしてプロットし、==混在していた異質な傾向==を見抜く。",
      "擬似相関の排除：見かけ上の強い相関に対して第3の要因を疑い、==誤った対策への投資==を防ぐ。"
    ],
    "quizzes": [
      {
        "question": "相関分析を実務で活用する際の正しい手順として、最も適切なものはどれですか。",
        "choices": [
          "相関係数を計算する前に散布図を描きデータの分布や外れ値を確認する",
          "強い相関が見られたら現場の確認を省いて直ちに因果関係があると断定する",
          "異なる条件で集めたデータを層別せずにすべて混ぜて分析する"
        ],
        "answerIndex": 0,
        "explanation": "外れ値や曲線関係、複数グループの混在があると相関係数だけでは実態を見誤ります。まず散布図で全体の形を確認するのが鉄則です。"
      },
      {
        "question": "2つの変数の間に強い相関が見られたものの、実際には別の第3の要因が両方を動かしていた現象を何と呼びますか。",
        "choices": [
          "擬似相関",
          "因果連鎖",
          "標準化"
        ],
        "answerIndex": 0,
        "explanation": "直接の因果関係がないにもかかわらず、共通の背景要因によって相関があるように見える現象を擬似相関と呼びます。"
      }
    ],
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "QC七つ道具",
            "termId": "term-052"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "仮説検定",
            "termId": "term-017"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "実験計画法",
            "termId": "term-055"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-052"
      ],
      "extensions": [
        "term-017",
        "term-055"
      ]
    }
  }
};
