export default {
  "id": "variance-std-dev",
  "title": "分散・標準偏差・不偏分散",
  "href": "/guides/stat/variance-standard-deviation",
  "category": "data",
  "domainId": "data",
  "registeredOn": "2026-12-09",
  "number": 389,
  "summary": "平均値が「だいたい真ん中」なら、分散と標準偏差は「どれくらい散らばっているか（ブレ幅）」を表すモノサシ。",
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
      "Variance & Standard Deviation"
    ]
  },
  "related": [
    {
      "id": "mean-median-mode",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "coefficient-of-variation",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-054",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "分散・標準偏差・不偏分散",
    "english": "Variance & Standard Deviation",
    "formalDefinition": "データのばらつきの大きさを測る基本指標。各データと平均値の差（偏差）を2乗して平均した値が「分散」、分散の正の平方根をとって元のデータと同じ単位に戻した値が「標準偏差」、標本から母集団の分散を偏りなく推定するためにデータ数から1を引いた自由度（n−1）で割った値が「不偏分散」。",
    "definitionSource": "統計検定2級公式テキスト・品質管理検定（QC検定）公式テキストの記述統計・標本分布に基づく。",
    "plainSummary": "平均値が「だいたい真ん中」なら、分散と標準偏差は「どれくらい散らばっているか（ブレ幅）」を表すモノサシ。工場の部品サイズや納期は、平均が目標どおりでも標準偏差が大きいと不良だらけになります。標本から全体を推測するときは「n−1」で割る不偏分散を使うのが鉄則です。",
    "certifications": [
      { "certId": "toukei-2" },
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "variance-std-dev-concept",
      "lead": "分散・標準偏差・不偏分散"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "平均値・中央値・最頻値",
            "termId": "mean-median-mode"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "変動係数（CV）",
            "termId": "coefficient-of-variation"
          },
          {
            "label": "正規分布（標準正規分布・3σ）",
            "termId": "normal-distribution-3sigma"
          },
          {
            "label": "工程能力",
            "termId": "term-054"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "点推定と区間推定（信頼区間）",
            "termId": "point-and-interval-estimation"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「平均が目標どおりなら品質はOK」の落とし穴",
        "cueQuestion": "部品の長さの規格は50mm±3mmだよ。測った5個の平均がぴったり50.0mmだったから、この工程は完璧だよね！",
        "aiAnswer": "もし中身が『44mm、45mm、50mm、55mm、56mm』だったら、平均はぴったり50.0mmなのに5個中4個が規格外の不良品だよ！品質管理では『平均（狙い値とのズレ）』と『標準偏差（ばらつきの広さ）』を必ずセットで見るのが鉄則なんだ。",
        "questionConclusion": "平均だけでは不良を見落とす",
        "points": [
          "平均値が目標どおりでも、ばらつき（標準偏差）が大きければ規格外の不良品が大量発生する。",
          "分散は2乗しているため単位が分かりにくいが、平方根をとった標準偏差なら元のデータと同じ単位（mm・分・円など）で規格幅と直接比較できる。"
        ],
        "questionFigure": {
          "asset": "variance-std-dev-q1",
          "alt": "平均ぴったり50mmだから合格！"
        },
        "answerFigure": {
          "asset": "variance-std-dev-a1",
          "alt": "平均50mmでも4個が規格外！　平均と標準偏差は必ずセットで見る"
        }
      },
      {
        "perspective": "視点2：なぜ「n」ではなく「n−1」で割るのか（不偏分散の直感）",
        "cueQuestion": "5個のデータの平均をとるなら5で割るのに、なんで不偏分散はわざわざ4（n−1）で割るの？計算がややこしいだけじゃない？",
        "aiAnswer": "工場全体（母集団）の本当の平均は分からないから、代わりに抜き取った5個の『標本平均』を使うよね。標本平均は必ずその5個のど真ん中に寄るから、本当の平均から測ったズレより『必ず小さめ』に出ちゃうんだ。その甘さ（過小評価）をちょうど補正するのが『n−1』で割る仕掛けなんだよ！",
        "questionConclusion": "nで割ると真のばらつきを甘く見積もる",
        "points": [
          "標本平均は抜き取った標本自身に最も近い値になるため、そのまま n で割ると母集団の真の分散より常に小さく見積もってしまう。",
          "自由度「n−1」で割る不偏分散を使うことで、標本から母集団のばらつきを偏りなく（不偏に）推定できる。"
        ],
        "questionFigure": {
          "asset": "variance-std-dev-q2",
          "alt": "なんでわざわざ1引くの？"
        },
        "answerFigure": {
          "asset": "variance-std-dev-a2",
          "alt": "標本平均の甘さを n−1 で補正！　n−1は母集団推定の過小評価補正"
        }
      }
    ],
    "quizzes": [
      {
        "question": "分散ではなく「標準偏差」が現場の実務で最もよく使われる主な理由はどれか。",
        "choices": [
          "分散の平方根をとることで元のデータと同じ単位に戻り、平均値や規格幅と直感的に比較できるから",
          "標準偏差は計算に平均値を使わないため、外れ値の影響を一切受けないから",
          "標準偏差は常に0から100までのパーセント値で表現されるから"
        ],
        "answerIndex": 0,
        "explanation": "分散は偏差を2乗しているため単位も2乗（mm²など）になりますが、標準偏差は平方根をとることで元の単位（mmなど）に戻り、現場の規格幅と直接比べられます。"
      },
      {
        "question": "抜き取り検査の標本データから工場全体（母集団）のばらつきを推定するとき、データ数nではなく「n−1」で割る不偏分散を使う理由はどれか。",
        "choices": [
          "標本平均を使うことでばらつきが実際より小さく見積もられる偏りを補正し、母集団の分散を偏りなく推定するため",
          "毎回必ずデータのうち最大値1個を除外して計算するルールになっているため",
          "計算結果を必ず整数に丸めるため"
        ],
        "answerIndex": 0,
        "explanation": "標本平均は標本データ自身の重心にあるため、真の母平均からのズレより小さくなります。自由度（n−1）で割ることでこの過小評価を数学的に補正できます。"
      }
    ],
    "related": {
      "prerequisites": [
        "mean-median-mode"
      ],
      "extensions": [
        "coefficient-of-variation",
        "term-054"
      ]
    },
    "workbench": "variance-std-dev",
    "tableHeadings": [
      "指標",
      "計算の割り算",
      "単位",
      "主な使いどころ"
    ],
    "comparison": [
      [
        "標本分散",
        "データ数 n で割る",
        "元の単位の2乗",
        "手元のデータ集団そのものの記述",
        "/guides/stat/variance-standard-deviation"
      ],
      [
        "不偏分散（s²）",
        "自由度 n−1 で割る",
        "元の単位の2乗",
        "標本から母集団（工場全体）のばらつきを推定",
        "/guides/stat/variance-standard-deviation"
      ],
      [
        "標準偏差（σ・s）",
        "分散の平方根をとる",
        "元のデータと同じ単位",
        "規格幅や平均値と直接比較する実務全般",
        "/guides/stat/variance-standard-deviation"
      ],
      [
        "範囲（R＝最大−最小）",
        "割り算なし（両端の差）",
        "元のデータと同じ単位",
        "少人数・現場の簡易管理図（Xbar-R管理図）",
        null
      ]
    ]
  }
};
