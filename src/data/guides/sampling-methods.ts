export default {
  "id": "sampling-methods",
  "title": "標本抽出法（単純無作為・層別・集落）",
  "href": "/guides/engineer/sampling-methods",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": ["design-qa"],
  "summary": "現場の条件やコストに合わせて「偏りを防ぎつつ、ムダなく代表を選ぶ」ための取り方の型。",
  "registeredOn": "2026-12-03",
  "number": 386,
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
      "Sampling Methods"
    ]
  },
  "related": [
    {
      "id": "population-vs-sample",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "term-017",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "標本抽出法（単純無作為・層別・集落）",
    "english": "Sampling Methods",
    "formalDefinition": "母集団から偏りなく効率的に標本を取り出すための設計手法の総称。すべての要素を等確率で選ぶ「単純無作為抽出」、性質の異なるグループごとに分けて選ぶ「層別抽出」、まとまり（塊）を選んで中を調べる「集落抽出」、一定間隔で選ぶ「系統抽出」などがある。",
    "definitionSource": "JIS Z 8101-1（統計―用語及び記号）／統計検定公式テキスト",
    "plainSummary": "現場の条件やコストに合わせて「偏りを防ぎつつ、ムダなく代表を選ぶ」ための取り方の型。",
    "certifications": [
      { "certId": "toukei-2" },
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "sampling-methods-concept",
      "lead": "代表的な4つの標本抽出法"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "母集団と標本（サンプリング）",
            "href": "/guides/engineer/population-vs-sample"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "層別（準備中）"
          },
          {
            "label": "抜取検査（準備中）"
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
        "perspective": "視点1：「層別抽出」と「集落抽出」はどう違うのか？",
        "cueQuestion": "層別抽出も集落抽出も、グループに分けて選ぶんだから、結局やってることはほとんど同じじゃないキュ？",
        "questionConclusion": "混ぜ方と選び方が真逆で、目的もまったく違う",
        "aiAnswer": "名前は似ているけど、グループの作り方と選び方が正反対ピヨ！\n**層別抽出**は「1号機・2号機」のように性質が違う層に分けて、**すべての層から少しずつ選ぶ**から精度がグッと上がるピヨね。\n一方、**集落抽出**は「全国100店舗のうち選んだ5店舗だけ全数調べる」のように、**一部の塊（集落）だけを選んで調査コストを下げる**手法ピヨよ。",
        "points": [
          "層別抽出の鉄則：層の中は似ていて層どうしは異なるように分け、すべての層から抽出することで推定精度を高める。",
          "集落抽出の鉄則：各集落が母集団の縮図になるように分け、一部の集落だけ調査して現場コストを抑える。"
        ],
        "questionFigure": {
          "asset": "sampling-methods-q1",
          "alt": "グループ分けは同じ？"
        },
        "answerFigure": {
          "asset": "sampling-methods-a1",
          "alt": "全層から少し vs 一部の箱を丸ごと！　層別は精度アップ、集落は調査コスト削減が狙い"
        }
      },
      {
        "perspective": "視点2：ベルトコンベアで「10個おきに取る（系統抽出）」に罠はないか？",
        "cueQuestion": "工場のラインで乱数表を使うのは大変だから、「ちょうど10個おきに1個抜く」系統抽出にしておけば、いつも安全でラクチンキュ！",
        "questionConclusion": "製造工程の周期と重なると致命的な偏りになる",
        "aiAnswer": "系統抽出は手軽で便利だけど、「工程の周期」とピッタリ重なる罠に要注意ピヨ！\n例えば、10個取りの金型で「10番目のキャビティだけ傷がある」のに、毎回10個おきに抜き取ると、全部不良に見えるか、逆に不良を1個も見逃すか極端な結果になるピヨね。\n系統抽出を使う前は、製造ロットや機械の周期と抽出間隔がかぶっていないか必ず確認するピヨよ。",
        "points": [
          "周期性の事前チェック：金型数・シフト交代・バッチサイズなどの周期と抽出間隔が一致しないようにする。",
          "最初の1個はランダムに：系統抽出でも開始位置を無作為に決めることで、人為的な偏りを減らせる。"
        ],
        "questionFigure": {
          "asset": "sampling-methods-q2",
          "alt": "等間隔なら公平だよね？"
        },
        "answerFigure": {
          "asset": "sampling-methods-a2",
          "alt": "周期と一致して大誤算！　系統抽出は工程の周期と重ならない間隔を選ぶ"
        }
      }
    ],
    "quizzes": [
      {
        "question": "A工場・B工場・C工場で生産条件が大きく異なる場合、全社の平均品質を最も精度よく推定できる抽出法はどれか？",
        "choices": [
          "3つの工場それぞれを層として分け、各工場から生産比率に応じて抽出する（層別抽出）",
          "3つの工場から1工場だけを無作為に選び、その工場の製品だけを調べる（集落抽出）",
          "出荷トラックの積載順で先頭から50個をまとめて取り出す（有意抽出）"
        ],
        "answerIndex": 0,
        "explanation": "工場間で品質差がある場合は、すべての工場（層）から偏りなく抜き取る層別抽出を行うことで、全体の推定誤差を小さくできます。"
      },
      {
        "question": "一定間隔で標本を取り出す「系統抽出」を工場ラインで用いる際に、最も注意すべきリスクはどれか？",
        "choices": [
          "抽出手順が複雑すぎて現場作業員が実行できないこと",
          "抽出間隔が設備や金型の周期と一致し、大きな偏りが生じること",
          "抽出する標本の総数が毎回ランダムに変動してしまうこと"
        ],
        "answerIndex": 1,
        "explanation": "系統抽出は手軽な反面、製造工程の周期（例：多連金型や定期清掃の間隔）と抽出間隔が同期すると、実態と大きくかけ離れた結果になる危険があります。"
      }
    ],
    "related": {
      "prerequisites": [
        "population-vs-sample"
      ],
      "extensions": [
        "term-017"
      ]
    }
  }
};
