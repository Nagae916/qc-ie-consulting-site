export default {
  "id": "term-012",
  "title": "平均故障時間（MTTF）",
  "category": "quality",
  "summary": "故障したら交換する製品で、使い始めてから最初に故障するまでの時間の平均です。",
  "domainId": "production",
  "secondaryDomains": ["design-qa"],
  "registeredOn": null,
  "href": "/guides/qc/mttf",
  "index": {
    "field": "quality",
    "theme": "reliability",
    "secondary": [
      "data"
    ],
    "themeTags": [
      "methods"
    ],
    "processTags": [
      "design",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "Mean Time to Failure"
    ]
  },
  "related": [
    {
      "id": "term-013",
      "role": "companion",
      "reason": "交換して使う部品の寿命と、修復して使う設備の利用可能な割合を区別できます。"
    },
    {
      "id": "term-011",
      "role": "companion",
      "reason": "修復して使い続ける設備と、故障したら交換する部品では、どこからどこまで測るかが違います。"
    },
    {
      "id": "term-047",
      "role": "companion",
      "reason": "交換式部品の寿命が短いと、部品交換による設備の停止が増えないか確認できます。"
    }
  ],
  "platform": {
    "skillTree": {
      "routes": [
        {
          "sources": [
            "term-009"
          ],
          "relation": "非修理・交換",
          "targets": [
            "term-012"
          ]
        },
        {
          "sources": [
            "term-009"
          ],
          "relation": "修理あり",
          "targets": [
            "term-011",
            "term-010"
          ]
        },
        {
          "sources": [
            "term-011",
            "term-010"
          ],
          "relation": "組み合わせ",
          "targets": [
            "term-013"
          ]
        }
      ]
    },
    "term": "平均故障時間（MTTF）",
    "english": "Mean Time to Failure",
    "formalDefinition": "修理を行わず交換する非修理系（電球・電子部品など）において、使用開始から最初の故障が発生するまでの平均時間を表す信頼性指標。",
    "plainSummary": "交換する製品・部品の「平均寿命」をならして見る",
    "certifications": [
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "mean-bars",
      "lead": "同じ条件で使った電球A〜Cが切れるまでの時間を比べると、平均（MTTF）と個々のばらつきが見えてきます。",
      "segments": [
        {
          "label": "電球A",
          "value": 720
        },
        {
          "label": "電球B",
          "value": 840
        },
        {
          "label": "電球C",
          "value": 900
        }
      ],
      "unit": "時間",
      "meanLabel": "MTTF（平均）",
      "axisLabel": "使用時間（経過時間）"
    },
    "dialogue": [
      {
        "perspective": "視点1：MTTF 820時間と算出された場合、現場ではどういったことに気をつけるべきだろうか？",
        "cueQuestion": "平均が820時間なら、800時間くらいで一斉交換しておけば安心キュ？\nでも、電球Aみたいに720時間で切れるものがあると、交換前に消えて作業が止まらないか心配キュ。",
        "aiAnswer": "止まると困る場所ほど、平均だけで期限を切るのは危険ピヨよ。\n過去の記録から早く切れる下限の傾向や、交換の手間・コストと停止リスクを比べて判断するのが実務ピヨ。",
        "questionFigure": {
          "asset": "mttf-replacement",
          "alt": "電球Aは720h、Bは840h、Cは900h、平均MTTFは820h。800hで一斉交換する前にAが切れる。"
        },
        "answerFigure": {
          "asset": "mttf-tradeoff",
          "alt": "同じ4本の棒と800hの破線に、約700hの実線を追加。一番早く切れたAを基準に交換時期を早める案。"
        }
      },
      {
        "perspective": "視点2：算出したMTTFは、設備保全や予備品の在庫管理にどのように役立てることができるだろうか？",
        "cueQuestion": "まだ切れていない電球や、予備品の在庫はどう考えればいいキュ？\n切れたものだけで平均を出すと、実態より短く見積もってしまう気がするキュ。",
        "aiAnswer": "いいところに気づいたピヨね。\nまだ動いているものは「少なくともその時間までは持った」という途中経過の記録として扱う必要があるピヨ。\n予備品数も平均だけでなく、調達にかかる時間と止まったときの痛みを合わせて決めるピヨよ。",
        "questionFigure": {
          "asset": "mttf-observation",
          "alt": "840hで観測終了。Aは720h、Bは840hで故障。未故障のCを除くと故障した2個だけの平均780hになり、長く動く個体が反映されない。"
        },
        "answerFigure": {
          "asset": "mttf-censoring",
          "alt": "電球Cは少なくとも840hは点灯。故障時刻は不明のまま記録し、予備品は平均寿命・調達時間・停止影響を合わせて決める。"
        },
        "points": [
          "平均寿命：どれくらいの使用期間が想定されるか",
          "調達期間：発注から納品までにどれくらい時間がかかるか",
          "停止影響：欠品して機械が止まったとき、現場や納期にどんな影響が出るか"
        ]
      }
    ],
    "quizzes": [
      {
        "question": "MTTFが820時間と算出された部品について、「次の部品も820時間までは交換しなくてよい」と判断できますか？",
        "choices": [
          "判断できる。820時間という数値が保証寿命を表しているから",
          "判断できない。820時間はあくまで平均であり、それより早く故障する個体もあるから",
          "判断できる。使用条件が同じであれば、部品ごとの寿命のばらつきはなくなるから"
        ],
        "answerIndex": 1,
        "explanation": "MTTFは平均値であり、すべての部品が820時間持つ保証ではありません。電球Aのように720時間で切れる個体もあるため、現場ではばらつきや停止リスクを踏まえて交換時期を決めます。"
      },
      {
        "question": "試験を840時間で打ち切った時点で、電球Cがまだ点灯していた場合、この記録はどう扱うべきですか？",
        "choices": [
          "840時間で故障したものとして平均を計算する",
          "まだ故障していないため、データから除外して計算する",
          "「少なくとも840時間までは故障しなかった」という途中打ち切り記録として残す"
        ],
        "answerIndex": 2,
        "explanation": "壊れた個体だけで平均を出すと寿命を実際より短く見積もってしまいます。未故障の個体も「840時間までは動作した」という情報（打ち切りデータ）として記録することが重要です。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-009"
      ],
      "extensions": [
        "term-011",
        "term-013"
      ]
    },
    "definitionSource": "参考：JIS Z 8115（ディペンダビリティ用語）／IEC 60050-192"
  },
  "quiz": {
    "question": "MTTFの例として適している記録はどれですか。",
    "choices": [
      "同じ条件で試した新品電球が初めてつかなくなるまでの時間",
      "包装機の修復作業の時間",
      "来月の設備の稼働予定"
    ],
    "answerIndex": 0,
    "explanation": "故障したら交換する品なら、使い始めから初故障までを調べます。"
  }
};
