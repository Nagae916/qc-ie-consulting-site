export default {
  "id": "scale-of-measurement",
  "title": "データの尺度水準（名義・順序・間隔・比例）",
  "href": "/guides/engineer/scale-of-measurement",
  "category": "data",
  "domainId": "data",
  "registeredOn": "2026-12-07",
  "number": 387,
  "summary": "同じ「数字」に見えても、背番号（名義）、ランキング順位（順序）、摂氏温度（間隔）、重さや売上（比例）では、足し算や割り算をしていいかが全く違います。",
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
      "Levels of Measurement"
    ]
  },
  "related": [
    {
      "id": "term-090",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "descriptive-vs-inferential",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "データの尺度水準（名義・順序・間隔・比例）",
    "english": "Levels of Measurement",
    "formalDefinition": "データが持つ数学的な性質と許容される演算によって4段階に分類する基準。質的データに属する名義尺度・順序尺度と、量的データに属する間隔尺度・比例尺度に分かれ、適切な統計手法を選ぶ出発点となる。",
    "definitionSource": "スティーヴンズ（S. S. Stevens, 1946）の尺度分類・統計検定公式テキストに基づく。",
    "plainSummary": "同じ「数字」に見えても、背番号（名義）、ランキング順位（順序）、摂氏温度（間隔）、重さや売上（比例）では、足し算や割り算をしていいかが全く違います。分析の前に「この数字は何のタイプか？」を見分ける4つのものさしです。",
    "certifications": [
      { "certId": "toukei-2" },
      { "certId": "ds-expert" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "scale-of-measurement-concept",
      "lead": "データの尺度水準（名義・順序・間隔・比例）"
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
            "label": "ノンパラメトリック検定（ウィルコクソン・マン・ホイットニー）（将来接続予定）"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "記述統計と推測統計",
            "href": "/guides/engineer/descriptive-vs-inferential"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「数字で書いてあれば全部平均をとっていい」の落とし穴",
        "cueQuestion": "工場のライン番号（1番・2番・3番）とか、満足度アンケート（1〜5）も全部数字なんだから、まとめて平均値を出せばOKだよね？",
        "aiAnswer": "ライン番号はただの区別ラベル（名義尺度）だから、平均2.1なんてラインは存在しないし意味ゼロだよ！順位や5段階評価（順序尺度）も『1と2の差』と『4と5の差』が同じ幅とは限らないから、原則は中央値や度数分布で見るのが基本なんだ。",
        "questionConclusion": "背番号の平均には意味がない",
        "points": [
          "名義尺度（分類コード・背番号など）は単なるラベルであり、大小比較や平均計算は意味を持たない。",
          "順序尺度（順位・満足度段階など）は間隔が均等とは限らないため、中央値や分布割合で捉えるのが原則。"
        ],
        "questionFigure": {
          "asset": "scale-of-measurement-q1",
          "alt": "数字だから平均が出せるはず！"
        },
        "answerFigure": {
          "asset": "scale-of-measurement-a1",
          "alt": "尺度に合う集計法を選ぼう！　名義は最頻値、順序は中央値が基本"
        }
      },
      {
        "perspective": "視点2：「間隔尺度」と「比例尺度」の違いは『絶対0点』",
        "cueQuestion": "昨日の気温は10℃で、今日は20℃だから『今日は昨日の2倍暖かい』って言っていいよね？",
        "aiAnswer": "摂氏（℃）の0℃は水が凍る温度を便宜上0と置いただけ（絶対0点がない＝間隔尺度）なんだ。絶対温度（ケルビン）で見れば283Kと293Kだから全然2倍じゃない！『2倍・半分』の割り算ができるのは、0が『完全に何もない』を意味する比例尺度（重さ・時間・金額など）だけだよ。",
        "questionConclusion": "摂氏0℃は「無」ではない",
        "points": [
          "間隔尺度（摂氏温度・西暦・偏差値など）は差（足し算・引き算）に意味があるが、絶対0点がないため「何倍」という比率は使えない。",
          "比例尺度（長さ・重さ・時間・売上・不良個数など）は絶対0点を持つため、四則演算・比率・変動係数まで扱える。"
        ],
        "questionFigure": {
          "asset": "scale-of-measurement-q2",
          "alt": "20÷10＝2倍暖かい！"
        },
        "answerFigure": {
          "asset": "scale-of-measurement-a2",
          "alt": "0が『何もない』なら割り算OK！　比率が語れるのは比例尺度だけ"
        }
      }
    ],
    "quizzes": [
      {
        "question": "次のデータのうち、「比例尺度」に分類されるもの（0が「無」を意味し、何倍という比率計算ができるもの）はどれか。",
        "choices": [
          "製品の加工所要時間（秒）",
          "テストの偏差値",
          "工場の製品カテゴリーコード"
        ],
        "answerIndex": 0,
        "explanation": "加工時間（0秒＝時間がかかっていない）は絶対0点を持つ比例尺度です。偏差値は間隔尺度、カテゴリーコードは名義尺度です。"
      },
      {
        "question": "顧客満足度アンケートの「1：不満、2：やや不満、3：普通、4：やや満足、5：満足」のようなデータに該当する尺度水準はどれか。",
        "choices": [
          "順序尺度",
          "比例尺度",
          "名義尺度"
        ],
        "answerIndex": 0,
        "explanation": "大小の順序には意味があるものの、各段階の心理的な間隔が完全に等しいとは保証されないため、順序尺度に分類されます。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-090"
      ],
      "extensions": [
        "descriptive-vs-inferential"
      ]
    }
  }
};
