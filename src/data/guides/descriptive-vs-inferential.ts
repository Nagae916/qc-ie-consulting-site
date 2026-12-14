export default {
  "id": "descriptive-vs-inferential",
  "title": "記述統計と推測統計",
  "href": "/guides/engineer/descriptive-vs-inferential",
  "category": "data",
  "domainId": "data",
  "summary": "手元の数字を分かりやすくまとめるのが「記述」、その一部から見えない全体を読み解くのが「推測」。",
  "registeredOn": "2026-12-03",
  "number": 384,
  "unified_group": "記述統計・QC七つ道具",
  "index": {
    "field": "data",
    "theme": "methods",
    "secondary": [],
    "themeTags": [
      "methods"
    ],
    "processTags": [
      "plan"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Descriptive vs Inferential Statistics"
    ]
  },
  "related": [
    {
      "id": "term-090",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "population-vs-sample",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-017",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "記述統計と推測統計",
    "english": "Descriptive vs Inferential Statistics",
    "formalDefinition": "手元に集めたデータの特徴を平均・分散・グラフなどで整理・要約する手法を「記述統計」、手元のデータ（標本）から確率論を用いて未知の全体（母集団）の性質を推定・検定する手法を「推測統計」という。",
    "definitionSource": "JIS Z 8101-1（統計―用語及び記号）／統計検定公式テキスト",
    "plainSummary": "手元の数字を分かりやすくまとめるのが「記述」、その一部から見えない全体を読み解くのが「推測」。",
    "certifications": [
      { "certId": "toukei-2" },
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "descriptive-vs-inferential-concept",
      "lead": "記述統計と推測統計の役割対比"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "データ品質",
            "href": "/guides/engineer/data-driven#data-quality"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "母集団と標本（サンプリング）",
            "href": "/guides/engineer/population-vs-sample"
          },
          {
            "label": "代表値と散布度（準備中）"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "仮説検定",
            "href": "/guides/stat/hypothesis-testing"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：手元データの平均が上がったなら、全体も良くなったと言い切れるか？",
        "cueQuestion": "新しい加工条件で10個だけ試作したら、平均強度が従来より3%高かったキュ！記述統計でハッキリ勝ってるんだから、全量切り替えて決定キュ！",
        "questionConclusion": "手元の平均差だけでは偶然か実力か分からない",
        "aiAnswer": "ちょっと待つピヨ！10個の平均が高いのは「手元データ（記述統計）」の事実にすぎないピヨ。\nもし製品ごとのバラつきが大きければ、たまたま丈夫な10個を引いただけの偶然かもしれないピヨね。\n「全体（母集団）でも本当に良くなったか」を判断するには、確率を使って偶然かどうかを見極める「推測統計（検定や区間推定）」の出番ピヨよ。",
        "points": [
          "記述と推測の境界：記述統計は「集めたデータそのもの」の要約であり、全体への一般化には推測統計が必要になる。",
          "バラつき込みの判断：平均値の差だけでなく、データの散らばりとサンプル数から「偶然の可能性」を評価する。"
        ],
        "questionFigure": {
          "asset": "descriptive-vs-inferential-q1",
          "alt": "平均が上なら勝ち？"
        },
        "answerFigure": {
          "asset": "descriptive-vs-inferential-a1",
          "alt": "バラつきが重なってる！　全体の判断には推測統計で偶然のブレを検証する"
        }
      },
      {
        "perspective": "視点2：高度な推測統計を使えば、グラフで眺める記述統計は不要か？",
        "cueQuestion": "どうせ全体を判断するなら、最初からソフトで仮説検定（推測統計）だけ回せばよくて、グラフを描く記述統計は飛ばしてもいいキュ？",
        "questionConclusion": "中身を見ずに検定すると異常値に騙される",
        "aiAnswer": "それは危ない近道ピヨ！データの中に「入力ミスで1桁多い異常値」や「2つの山に分かれた分布」が混ざっていても、検定ソフトはそのまま計算結果を返してしまうピヨ。\nまずはヒストグラムや散布図といった「記述統計」でデータの素顔をしっかり観察し、前提が崩れていないか確かめてから推測統計に進むのが鉄則ピヨよ。",
        "points": [
          "可視化ファースト：推測統計にかける前に、ヒストグラムや箱ひげ図で外れ値・偏り・欠損を必ず確認する。",
          "両輪のワークフロー：記述統計で「現状の理解と仮説づくり」を行い、推測統計で「全体への裏付け」を取る。"
        ],
        "questionFigure": {
          "asset": "descriptive-vs-inferential-q2",
          "alt": "p値だけ見れば十分？"
        },
        "answerFigure": {
          "asset": "descriptive-vs-inferential-a2",
          "alt": "外れ値1個に引っ張られてた！　記述統計でデータの素顔を見てから推測統計へ進む"
        }
      }
    ],
    "quizzes": [
      {
        "question": "次のうち、「推測統計」に該当する分析はどれか？",
        "choices": [
          "先月出荷した全製品の不良件数を項目別にパレート図へまとめる",
          "製造ラインから抜き取った30個の寸法から、その日の全生産品の平均寸法を区間推定する",
          "従業員100人の通勤時間の平均値と中央値を計算する"
        ],
        "answerIndex": 1,
        "explanation": "一部（標本30個）のデータから未知の全体（全生産品＝母集団）の性質を確率的に推定するのが推測統計です。AとCは手元データそのものを要約する記述統計です。"
      },
      {
        "question": "データ分析において、推測統計を実施する前に記述統計でグラフ化を行う最も重要な理由はどれか？",
        "choices": [
          "外れ値や分布の偏りなど、計算の前提を崩す特徴を事前に見抜くため",
          "グラフを作成するとサンプル数を自動的に増やせるため",
          "記述統計だけで母集団の真の値を誤差ゼロで特定できるため"
        ],
        "answerIndex": 0,
        "explanation": "外れ値や二峰性（山が2つある分布）を見落としたまま検定や推定を行うと誤った結論を導くため、事前の可視化と要約が不可欠です。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-090"
      ],
      "extensions": [
        "population-vs-sample",
        "term-017"
      ]
    }
  }
};
