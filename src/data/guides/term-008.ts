export default {
  "id": "term-008",
  "title": "管理図",
  "featuredOnMap": true,
  "category": "quality",
  "summary": "管理図を、工程安定性、異常検知、ばらつき管理、品質改善の観点から整理します。",
  "domainId": "data",
  "secondaryDomains": ["design-qa", "production"],
  "registeredOn": null,
  "href": "/guides/engineer/control-chart",
  "index": {
    "field": "quality",
    "theme": "process",
    "secondary": [
      "data"
    ],
    "themeTags": [
      "methods"
    ],
    "processTags": [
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
      "reason": "工程の実績を時系列で置くと、いつもと違う変動が起きた回を見つけられます。"
    },
    {
      "id": "term-052",
      "role": "companion",
      "reason": "時系列の異常を見る管理図と、多い不良を絞るパレート図などを使い分けられます。"
    },
    {
      "id": "term-054",
      "role": "companion",
      "reason": "管理図で工程の安定を確かめてから、規格に対する能力を評価できます。"
    }
  ],
  "platform": {
    "format": "compact",
    "term": "管理図",
    "english": "Control Chart",
    "plainSummary": "管理図を、工程安定性、異常検知、ばらつき管理、品質改善の観点から整理します。",
    "formalDefinition": "工程から得られる品質データを時系列にプロットし、中心線（CL）と上方・下方管理限界線（UCL・LCL）を用いて、工程が「統計的管理状態（偶然原因のみの安定状態）」にあるか、異常原因が混入しているかを監視する手法。",
    "definitionComparisons": [
      [
        "基本構成",
        "中心線（CL＝平均値）、上方管理限界線（UCL＝CL＋3σ）、下方管理限界線（LCL＝CL−3σ）。※規格線（公差）とは別物。"
      ]
    ],
    "certifications": [],
    "workbench": "control-chart",
    "diagram": {
      "kind": "motion",
      "lead": "不良品が出る前（規格外になる前）に、管理限界線のはみ出しや連続偏りから工程の異変を早期に掴むのが管理図の本質。"
    },
    "dialogue": [
      {
        "perspective": "視点1：現場・工程管理の目線",
        "cueQuestion": "管理図の線って、図面に書いてある「合格・不合格の規格線」と同じものキュ？\n線の中に入っていれば合格、出たら不良品ってことじゃないのかキュ。",
        "aiAnswer": "規格線と管理限界線はまったく別物ピヨ！\n規格線は「お客さんとの約束」、管理限界線は「普段の工程の実力（ばらつき幅）」を表すピヨ。規格の中に入っていても管理限界線を飛び出したら、設備や材料に何か異変が起きたサインだから不良が出る前に手を打てるピヨ。",
        "points": [
          "管理図に規格線を重ねて描くと混同のもとになります。まずは工程そのものが安定しているかを見るのが第一歩です。"
        ]
      },
      {
        "perspective": "視点2：統計・改善の目線",
        "cueQuestion": "じゃあ、点が管理限界線の外に出なければ、ずっと安心して放っておいていいキュ？\n線の中に収まっていれば異常なしに見えるキュ。",
        "aiAnswer": "線の中にあっても「点の並び方のクセ」を見逃しちゃダメピヨ！\n中心線より上に7点連続で偏ったり、右肩上がりの傾向が続いたりしたら、工具の摩耗やロット切り替わりなど異常原因が忍び込んでいる証拠ピヨ。",
        "points": [
          "はみ出しだけでなく「連（偏り）」「傾向」「周期性」を見ることで、突発不良を未然に防ぐ予知的な工程管理が実現します。"
        ]
      }
    ],
    "practice": [
      "量産工程の日常監視：寸法・重量・不良率などを時系列で監視し、==刃具摩耗や温度ドリフト==を不良発生前に検知する。",
      "改善効果の定着確認：工程改善の前後で管理図のばらつき幅（UCL〜LCL）が狭まり、==安定状態へ移行したか==を客観的に示す。",
      "異常原因の切り分け：誰がやっても起きる「偶然原因」と、特定条件で起きる「異常原因」を分け、==過剰調整（ハンチング）==を防ぐ。"
    ],
    "quizzes": [
      {
        "question": "管理図における「管理限界線」の役割として最も適切な説明はどれですか。",
        "choices": [
          "工程に普段とは異なる異常原因が入り込んでいないかを統計的に見張る基準線",
          "顧客と約束した製品の合格と不合格を判定するための仕様の上限と下限",
          "作業者の熟練度や生産目標の達成度を毎日評価するためのノルマの線"
        ],
        "answerIndex": 0,
        "explanation": "管理限界線は工程本来のばらつきから統計的に求める監視基準であり、製品の合否を決める規格線（仕様）とは区別して使います。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "QC七つ道具",
            "termId": "term-052"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "管理図",
            "termId": "term-008"
          },
          {
            "label": "工程能力",
            "termId": "term-054"
          },
          {
            "label": "仮説検定",
            "termId": "term-017"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "なぜなぜ分析",
            "termId": "five-whys"
          },
          {
            "label": "是正処置",
            "termId": "term-015"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "TQM",
            "termId": "term-255"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-052"
      ],
      "extensions": [
        "five-whys",
        "term-015",
        "term-255"
      ]
    }
  }
};
