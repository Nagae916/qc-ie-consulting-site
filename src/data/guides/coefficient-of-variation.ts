export default {
  "id": "coefficient-of-variation",
  "title": "変動係数（CV）",
  "href": "/guides/engineer/coefficient-of-variation",
  "category": "data",
  "domainId": "data",
  "registeredOn": "2026-12-09",
  "number": 390,
  "summary": "平均に対する割合（標準偏差 ÷ 平均）に直すことで、単位も規模も違うモノ同士のばらつきをフェアに比べられます。",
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
      "Coefficient of Variation"
    ]
  },
  "related": [
    {
      "id": "variance-std-dev",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "xyz-analysis",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "descriptive-vs-inferential",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "変動係数（CV）",
    "english": "Coefficient of Variation",
    "formalDefinition": "標準偏差を平均値で割って求める無次元（単位のない）の相対的なばらつき指標。平均値の大きさや測定単位が異なる2つ以上のデータ集団について、ばらつきの大きさを同じ土俵で比較するために用いる。",
    "definitionSource": "統計検定2級公式テキスト・品質管理検定（QC検定）公式テキストの記述統計・相対散布度に基づく。",
    "plainSummary": "「ゾウの体重のブレ10kg」と「ネズミの体重のブレ10g」、どっちが激しくばらついている？標準偏差をそのまま比べるとゾウの方が大きく見えますが、平均に対する割合（標準偏差 ÷ 平均）に直す「変動係数（CV）」を使えば、単位も規模も違うモノ同士をフェアに比べられます。",
    "certifications": [
      { "certId": "toukei-2" },
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "coefficient-of-variation-concept",
      "lead": "変動係数（CV）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "分散・標準偏差・不偏分散",
            "termId": "variance-std-dev"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "XYZ分析",
            "termId": "xyz-analysis"
          },
          {
            "label": "記述統計と推測統計",
            "termId": "descriptive-vs-inferential"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「標準偏差が大きい＝不安定」と決めつける罠",
        "cueQuestion": "A商品の日次売上の標準偏差は100個、B商品は10個だよ。数字が10倍大きいA商品の方がずっと売れ行きが不安定だから、A商品の需要予測を最優先で見直すべきだよね？",
        "aiAnswer": "平均売上を見ないと騙されるよ！もしA商品は毎日平均1,000個売れる主力品ならブレ幅はたった10%（CV=0.10）で超安定（X品目）。逆にB商品は平均20個しか売れないのに10個もブレるから50%（CV=0.50）の乱高下（Z品目）なんだ。CVに直せば真の不安定品が一発で見抜けるよ。",
        "questionConclusion": "標準偏差の絶対値だけでは誤判定",
        "points": [
          "変動係数（CV）は標準偏差を平均値で割ることで単位を消し、規模や単位の異なるデータのばらつきを相対比較できる。",
          "在庫管理のXYZ分析では、品目ごとの需要のCVを用いて需要の安定度（X・Y・Z）を分類する。"
        ],
        "questionFigure": {
          "asset": "coefficient-of-variation-q1",
          "alt": "100個もブレるA商品が大問題！"
        },
        "answerFigure": {
          "asset": "coefficient-of-variation-a1",
          "alt": "平均で割ると評価が完全逆転！　規模が違う比較はCVで揃える"
        }
      },
      {
        "perspective": "視点2：変動係数が「使えないデータ」に要注意（比例尺度ルール）",
        "cueQuestion": "便利だね！じゃあ気温（摂氏℃）のばらつきや、赤字と黒字が混ざる利益データにも、ぜんぶ変動係数を使えばいいんだよね？",
        "aiAnswer": "ストップ！変動係数は『平均値で割る』から、平均が0に近いと数値が無限大に吹き飛ぶし、マイナスの値や0が絶対的な無を意味しない間隔尺度（摂氏温度など）では意味が壊れてしまうんだ。CVが使えるのは『長さ・重さ・売上個数・作業時間』のように0以上しか取らない比例尺度だけだよ！",
        "questionConclusion": "0やマイナスがあるデータでは破綻",
        "points": [
          "変動係数は平均値で割り算を行うため、0や負の値をとり得るデータや間隔尺度（摂氏温度など）には適用できない。",
          "販売数量・重量・寸法・作業時間など、絶対的なゼロ点を持つ正の比例尺度データに対して使用するのが統計上の原則。"
        ],
        "questionFigure": {
          "asset": "coefficient-of-variation-q2",
          "alt": "どんなデータもCVで割っちゃえ！"
        },
        "answerFigure": {
          "asset": "coefficient-of-variation-a2",
          "alt": "正の比例尺度（個数・時間・重さ）限定！　CVは0以上の比例尺度でのみ使う"
        }
      }
    ],
    "quizzes": [
      {
        "question": "標準偏差ではなく「変動係数（CV）」を使うべき場面として、最も適切なものはどれか。",
        "choices": [
          "平均値や単位が大きく異なる複数の商品・工程について、相対的なばらつきの大きさを公平に比較したいとき",
          "同じラインで作る同一規格部品の寸法が、設計公差内に収まっているか直接確認したいとき",
          "摂氏温度や赤字・黒字が混在する月次損益データのばらつきを比較したいとき"
        ],
        "answerIndex": 0,
        "explanation": "変動係数は標準偏差を平均値で割って無次元化するため、規模（平均値）や単位が異なる集団同士のばらつき比較やXYZ分析に適しています。"
      },
      {
        "question": "次のうち、変動係数（CV）を適用するのが統計的に不適切なデータはどれか。",
        "choices": [
          "冬の屋外気温（摂氏℃）や、プラスとマイナスが混在する月次営業利益のデータ",
          "物流センターにおける各商品の日次出荷個数データ",
          "工場ラインにおける製品1個あたりの組立作業時間データ"
        ],
        "answerIndex": 0,
        "explanation": "変動係数は絶対的なゼロ点を持つ正の比例尺度でのみ意味を持ちます。摂氏温度（間隔尺度）や負の値・0付近の平均を含む損益データでは破綻します。"
      }
    ],
    "related": {
      "prerequisites": [
        "variance-std-dev"
      ],
      "extensions": [
        "xyz-analysis",
        "descriptive-vs-inferential"
      ]
    },
    "workbench": "coefficient-of-variation",
    "tableHeadings": [
      "指標・手法",
      "計算の考え方",
      "単位の有無",
      "使い分けのポイント"
    ],
    "comparison": [
      [
        "標準偏差（σ・s）",
        "平均からの絶対的なブレ幅",
        "あり（元データと同じ）",
        "同じ尺度・同じ平均帯のデータ比較、規格照合",
        "/guides/stat/variance-standard-deviation"
      ],
      [
        "変動係数（CV）",
        "標準偏差 ÷ 平均値",
        "なし（無次元・比率）",
        "平均規模や単位が異なるデータ同士のばらつき比較",
        "/guides/engineer/coefficient-of-variation"
      ],
      [
        "XYZ分析",
        "品目ごとの需要のCVで3分類",
        "なし（CVしきい値）",
        "在庫の需要安定性（X安定・Y変動・Z不規則）判定",
        "/guides/engineer/xyz-analysis"
      ],
      [
        "SN比（タグチメソッド）",
        "信号（平均）とノイズ（ばらつき）の比",
        "デシベル（dB）",
        "品質工学におけるロバスト設計の評価",
        "/guides/engineer/quality-engineering"
      ]
    ]
  }
};
