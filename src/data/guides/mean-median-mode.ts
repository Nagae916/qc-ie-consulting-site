export default {
  "id": "mean-median-mode",
  "title": "平均値・中央値・最頻値",
  "href": "/guides/stat/mean-median-mode",
  "category": "data",
  "domainId": "data",
  "registeredOn": "2026-12-07",
  "number": 388,
  "summary": "データの「だいたい真ん中」を表す3兄弟。",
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
      "Mean, Median, Mode"
    ]
  },
  "related": [
    {
      "id": "descriptive-vs-inferential",
      "role": "prerequisite",
      "reason": "前提"
    }
  ],
  "platform": {
    "term": "平均値・中央値・最頻値",
    "english": "Mean, Median, Mode",
    "formalDefinition": "データの中心的な傾向（代表値）を表す3つの基本指標。全データの合計を個数で割る平均値（Mean）、データを小さい順に並べた真ん中の値である中央値（Median）、最も多く出現する値である最頻値（Mode）からなる。",
    "definitionSource": "統計検定公式テキスト・品質管理検定（QC検定）公式テキストの記述統計・代表値に基づく。",
    "plainSummary": "データの「だいたい真ん中」を表す3兄弟。ぜんぶ足して割る『平均値』、背の順に並べてど真ん中の『中央値』、一番人気の『最頻値』——外れ値（極端に大きい値）が1つ混ざるだけで、平均値だけは一気に引っ張られてしまいます。",
    "certifications": [
      { "certId": "toukei-2" },
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "mean-median-mode-concept",
      "lead": "平均値・中央値・最頻値"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "記述統計と推測統計",
            "href": "/guides/engineer/descriptive-vs-inferential"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "分散・標準偏差・不偏分散（将来接続予定）"
          },
          {
            "label": "箱ひげ図と五数要約（将来接続予定）"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "正規分布（標準正規分布・3σ）（将来接続予定）"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「平均納期は3日だから安心」に潜む外れ値の罠",
        "cueQuestion": "修理対応の平均時間が60分になったよ！現場の作業員全員が遅くなったってことだよね？",
        "aiAnswer": "生データと中央値を見てごらん！7件のうち6件は40分前後で終わっているのに、部品欠品で200分かかった1件（外れ値）が平均を60分へ引き上げているだけなんだ。全員を指導するのではなく、その1件の特殊原因（欠品）を潰すのが正しい打ち手だよ。",
        "questionConclusion": "平均だけでは実態を見誤る",
        "points": [
          "平均値は全データを均等に反映するため、たった1つの極端な外れ値（特殊トラブルや超高額案件）で大きく歪む。",
          "歪んだ分布や外れ値があるデータでは、中央値を併記することで「典型的な現場の実感」を正しく掴める。"
        ],
        "questionFigure": {
          "asset": "mean-median-mode-q1",
          "alt": "全員60分かかってるのかな？"
        },
        "answerFigure": {
          "asset": "mean-median-mode-a1",
          "alt": "1件の外れ値が平均を押し上げた！　外れ値があるときは中央値も必ず見る"
        }
      },
      {
        "perspective": "視点2：「平均も中央値も同じ50点」でも安心できない二峰性",
        "cueQuestion": "アンケート結果が平均50点、中央値も50点だったよ！みんな『ちょうど真ん中の50点』くらいってことだよね？",
        "aiAnswer": "分布を見ないと危ないよ！もし『大満足の80点グループ』と『大不満の20点グループ』に真っ二つに割れていたら（二峰性）、平均も中央値も50点になるのに、50点の人はほとんどいないんだ。代表値だけで判断せず、ヒストグラムや最頻値で『山の形』を必ず確認しよう。",
        "questionConclusion": "真ん中に誰もいないこともある",
        "points": [
          "二峰性（2つのグループが混在した分布）では、平均値も中央値も「実際にはほとんど存在しない中間値」を指してしまう。",
          "平均値・中央値・最頻値のズレを確認するとともに、ヒストグラム等で分布全体の形を可視化する習慣が重要。"
        ],
        "questionFigure": {
          "asset": "mean-median-mode-q2",
          "alt": "みんな50点あたりに集まってるはず！"
        },
        "answerFigure": {
          "asset": "mean-median-mode-a2",
          "alt": "実は20点と80点に真っ二つ！　代表値とセットで分布の形を見る"
        }
      }
    ],
    "quizzes": [
      {
        "question": "少数の極端に大きな値（外れ値）が含まれる年収データや設備の修理時間データで、全体の典型的な水準を把握するのに最も適した代表値はどれか。",
        "choices": [
          "中央値",
          "平均値",
          "最大値"
        ],
        "answerIndex": 0,
        "explanation": "中央値はデータを大きさ順に並べた真ん中の値であるため、極端な外れ値の影響をほとんど受けず、偏りのある分布の典型値を表すのに適しています。"
      },
      {
        "question": "靴のサイズ別売上データから「最もよく売れている売れ筋サイズ」を特定したい場合、最も適切な代表値はどれか。",
        "choices": [
          "最頻値",
          "平均値",
          "中央値"
        ],
        "answerIndex": 0,
        "explanation": "最も出現回数が多い値を表す最頻値（モード）を使えば、実際に一番売れているサイズを特定できます（平均サイズでは存在しないサイズになることがあります）。"
      }
    ],
    "related": {
      "prerequisites": [
        "descriptive-vs-inferential"
      ],
      "extensions": []
    },
    "workbench": "mean-median-mode",
    "tableHeadings": [
      "代表値",
      "求め方",
      "外れ値の影響",
      "向いているデータ・場面"
    ],
    "comparison": [
      [
        "平均値",
        "合計 ÷ データ個数",
        "非常に受けやすい",
        "左右対称な測定値（寸法・重量など）",
        null
      ],
      [
        "中央値",
        "大きさ順に並べた真ん中",
        "ほとんど受けない",
        "歪んだ分布（年収・納期・修理時間）",
        null
      ],
      [
        "最頻値",
        "最も出現回数が多い値",
        "受けない",
        "売れ筋サイズ・名義データの代表",
        null
      ],
      [
        "データの尺度水準",
        "4分類（名義〜比例）",
        "指標選択の前提",
        "どの代表値を使ってよいかの判定基準",
        "/guides/engineer/scale-of-measurement"
      ]
    ]
  }
};
