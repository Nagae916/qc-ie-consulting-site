export default {
  "id": "term-054",
  "title": "工程能力",
  "category": "quality",
  "summary": "工程能力を、規格を満たす能力、Cp/Cpk、ばらつき管理、品質改善の観点から整理します。",
  "domainId": "data",
  "secondaryDomains": ["design-qa", "production"],
  "registeredOn": null,
  "href": "/guides/engineer/process-capability",
  "index": {
    "field": "quality",
    "theme": "process",
    "secondary": [
      "production",
      "data"
    ],
    "themeTags": [
      "methods"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-007",
      "role": "companion",
      "reason": "工程が管理された後、今のばらつきで規格を満たせるか判断できます。"
    },
    {
      "id": "term-008",
      "role": "companion",
      "reason": "管理図で工程の安定を確かめてから、規格に対する能力を評価できます。"
    },
    {
      "id": "term-052",
      "role": "companion",
      "reason": "ばらつきの分布を図で見て、工程能力の数値だけでは隠れる偏りを調べられます。"
    },
    {
      "id": "term-055",
      "role": "companion",
      "reason": "条件を変えた実験で原因を絞り、改善した工程が仕様に対して安定しているか確かめられます。"
    }
  ],
  "quiz": {
    "question": "工程能力指数を継続的な判断に使う前に、確認したいことは？",
    "choices": [
      "工程が安定し、測定と規格の条件が合っていること",
      "直近の平均が目標値に近いことだけ",
      "規格の上側だけを無視できること"
    ],
    "answerIndex": 0,
    "explanation": "指数を解釈するには、まず工程の変動と測定・規格の条件を確認します。"
  },
  "platform": {
    "format": "compact",
    "term": "工程能力（Cp・Cpk）",
    "english": "Process Capability",
    "plainSummary": "工程能力を、規格を満たす能力、Cp/Cpk、ばらつき管理、品質改善の観点から整理します。",
    "formalDefinition": "統計的に安定した工程が、定められた規格幅（公差）の中にどれだけの余裕を持って製品を作り込めるかを表す実力指標（Process Capability）。",
    "definitionComparisons": [
      [
        "代表指標",
        "**Cp（工程能力指数）**：規格幅 ÷ 工程のばらつき幅（6σ）。ばらつきの細さ（ポテンシャル）を測る。\n**Cpk（偏り考慮の工程能力指数）**：平均値の中心からのズレ（偏り）も織り込んだ実際の余裕度。一般に **1.33以上** が量産工程の合格目安とされる。"
      ]
    ],
    "certifications": [],
    "workbench": "process-capability",
    "diagram": {
      "kind": "motion",
      "lead": "ばらつきが小さくても中心がズレていれば不良が出る。Cp（ばらつき）とCpk（偏り込みの実力）をセットで1.33以上へ導くのが工程設計の要。"
    },
    "dialogue": [
      {
        "perspective": "視点1：現場・品質管理の目線",
        "cueQuestion": "うちの工程、Cpが1.50もあるから超優秀だよねキュ？\nなのにたまに規格外れの不良が出るのはなんでキュ？",
        "aiAnswer": "Cpは「山の細さ」しか見てなくて、「山の位置のズレ」を見てないピヨ！\nダーツで言えば、矢は狭い範囲にまとまってるのに、的のど真ん中から右にズレてる状態ピヨ。だから中心ズレも織り込むCpkを見ないと本当の不良リスクは分からないピヨ。",
        "points": [
          "中心がズレているだけなら加工条件やオフセット調整ですぐ改善できます。まずは「偏り（Cpk）」を直し、次に「ばらつき（Cp）」を縮めるのが現場の定石です。"
        ]
      },
      {
        "perspective": "視点2：設計・顧客要求の目線",
        "cueQuestion": "じゃあ、Cpkは高ければ高いほどいいってことキュ？\n2.0とか3.0を目指すべきなのかキュ？",
        "aiAnswer": "過剰に高すぎると、必要以上に高価な設備や厳しい管理でコストが膨らむピヨ！\n一般的な量産工程では1.33以上が標準目安で、安全に関わる重要特性だけ1.67以上を狙うみたいに、品質コストとのバランスで目標を決めるピヨ。",
        "points": [
          "工程能力指数は「工程が管理図で安定していること」が計算の前提です。異常点だらけの工程でCpやCpkを出しても意味のある評価になりません。"
        ]
      }
    ],
    "practice": [
      "量産移行（工程承認・PPAP）の合否判定：新規ラインや金型立ち上げ時に==Cpk 1.33以上==をクリアしているか確認し、顧客へ品質保証根拠を示す。",
      "偏り調整とばらつき低減の切り分け：CpとCpkの差が大きければ「==中心合わせ（段取・オフセット調整）==」、Cp自体が低ければ「設備・治具のばらつき改善」へ打ち手を絞る。",
      "設計公差の見直し交渉：どうしてもCpkが1.0未満になる工程では、設計部門と機能上の許容限界を再確認し、==DFM視点で公差を最適化==する。"
    ],
    "quizzes": [
      {
        "question": "ある工程でCpは十分に高い値なのに、Cpkが低い値になっている場合、その工程の状態として正しいものはどれですか。",
        "choices": [
          "ばらつき自体は小さいが、平均値が規格の中心から大きく偏っている",
          "平均値は規格のど真ん中にあるが、ばらつきが大きすぎて規格をはみ出している",
          "ばらつきも中心のズレもまったくなく、不良が発生する可能性がゼロである"
        ],
        "answerIndex": 0,
        "explanation": "Cpはばらつきの幅だけを評価し、Cpkは平均値の偏りも加味して評価します。Cpが高くCpkが低いときは、分布の中心が規格の片側へ寄っているサインです。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "QC七つ道具",
            "termId": "term-052"
          },
          {
            "label": "管理図",
            "termId": "term-008"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "工程能力（Cp・Cpk）",
            "termId": "term-054"
          },
          {
            "label": "設計品質",
            "termId": "term-003"
          },
          {
            "label": "標準化",
            "termId": "term-045"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "品質工学",
            "termId": "term-076"
          },
          {
            "label": "実験計画法",
            "termId": "term-055"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "品質コスト",
            "termId": "cost-of-quality"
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
        "term-052",
        "term-008"
      ],
      "extensions": [
        "term-076",
        "term-055",
        "cost-of-quality",
        "term-255"
      ]
    }
  }
};
