export default {
  "id": "boxplot-five-number",
  "title": "箱ひげ図と五数要約",
  "href": "/guides/stat/boxplot",
  "category": "data",
  "domainId": "data",
  "registeredOn": "2026-12-09",
  "number": 391,
  "summary": "データの「真ん中半分（25%〜75%）」を箱に入れ、上下の残りをひげで描いた超コンパクトな分布図。",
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
      "Box Plot & Five-Number Summary"
    ]
  },
  "related": [
    {
      "id": "mean-median-mode",
      "role": "prerequisite",
      "reason": "前提"
    }
  ],
  "platform": {
    "term": "箱ひげ図と五数要約",
    "english": "Box Plot & Five-Number Summary",
    "formalDefinition": "データを小さい順に並べて4等分したときの5つの代表点（最小値・第1四分位数Q1・中央値Q2・第3四分位数Q3・最大値）を「五数要約」と呼び、これを箱（Q1〜Q3）とひげで図示したグラフが「箱ひげ図」。中央50%の散らばり（IQR＝Q3−Q1）や分布の偏り、外れ値を一目で把握できる。",
    "definitionSource": "統計検定2級公式テキスト・データサイエンティスト検定（DS検定）公式リファレンス・Tukeyの探索的データ解析に基づく。",
    "plainSummary": "データの「真ん中半分（25%〜75%）」を箱に入れ、上下の残りをひげで描いた超コンパクトな分布図。平均値だけでは見えない「偏り」や「飛び抜けた外れ値」を一瞬で見抜けるうえ、工場のA・B・Cラインを横に並べて比べるのに最強のグラフです。",
    "certifications": [
      { "certId": "toukei-2" },
      { "certId": "ds-expert" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "boxplot-five-number-concept",
      "lead": "箱ひげ図と五数要約"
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
            "label": "ヒストグラム（度数分布表）",
            "termId": "histogram-frequency-table"
          },
          {
            "label": "層別",
            "termId": "stratification"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "異常検知（設備・品質データ）",
            "termId": "anomaly-detection"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「箱が大きい＝データ数が多い」という勘違い",
        "cueQuestion": "この箱ひげ図、中央値より右側の箱が左側の2倍も長いよ！ってことは、右半分の方がデータ個数も2倍たくさん入ってるんだよね？",
        "aiAnswer": "そこが一番引っかかりやすい罠だよ！箱ひげ図はデータをちょうど『25%ずつ4等分』しているから、左の箱も右の箱も入っているデータ個数は全く同じ25%ずつなんだ。箱が長いのは『同じ25%のデータが広い範囲にまばらに散らばっている（密度が薄い）』という意味なんだよ！",
        "questionConclusion": "箱の長さとデータ個数は逆の意味",
        "points": [
          "箱ひげ図の4区間（最小〜Q1、Q1〜中央値、中央値〜Q3、Q3〜最大）には、それぞれ全データの約25%ずつが含まれる。",
          "そのため、箱やひげが短い区間ほどデータが密集しており、長い区間ほどデータがまばらに散らばっている（裾が長い）ことを示す。"
        ],
        "questionFigure": {
          "asset": "boxplot-five-number-q1",
          "alt": "箱が長い方にデータが集中してる！"
        },
        "answerFigure": {
          "asset": "boxplot-five-number-a1",
          "alt": "4区間すべて個数は同じ25%ずつ！　狭い区間ほどデータが高密度"
        }
      },
      {
        "perspective": "視点2：箱ひげ図の弱点「二峰性（山が2つ）」はヒストグラムと併用して見抜く",
        "cueQuestion": "箱ひげ図はコンパクトで外れ値も分かるし、もうヒストグラムは使わなくて全部箱ひげ図だけでいいよね？",
        "aiAnswer": "箱ひげ図は情報を5つの数値にギュッと圧縮しているから、もしデータの中に『朝シフトの山（40秒）』と『夜シフトの山（60秒）』の2つの山（二峰性）が混ざっていても、見た目上はきれいな1つの箱に見えてしまうんだ。複数グループの横並び比較は箱ひげ図、詳しい分布の山の形はヒストグラムと使い分けるのがプロだよ！",
        "questionConclusion": "箱ひげ図は山の数が隠れてしまう",
        "points": [
          "箱ひげ図は複数グループ（ライン別・拠点別・月別）の分布と外れ値を並べて比較するのに非常に優れる。",
          "一方で、分布の山が2つある「二峰性」などの微細な形状は箱の中に隠れるため、重要工程ではヒストグラムや層別と併用して確認する。"
        ],
        "questionFigure": {
          "asset": "boxplot-five-number-q2",
          "alt": "左右対称だしキレイな正規分布だ！"
        },
        "answerFigure": {
          "asset": "boxplot-five-number-a2",
          "alt": "二峰性はヒストグラムや層別で確認！　箱ひげ図×ヒストグラムの併用が鉄則"
        }
      }
    ],
    "quizzes": [
      {
        "question": "箱ひげ図において、中央値から第3四分位数（Q3）までの区間が、第1四分位数（Q1）から中央値までの区間よりずっと長い場合、データの分布はどう読み取れるか。",
        "choices": [
          "どちらの区間もデータ個数は同じ約25%ずつだが、中央値〜Q3の区間の方がデータが広い範囲にまばらに散らばっている",
          "中央値〜Q3の区間には、Q1〜中央値の区間よりはるかに多くのデータ個数が集中している",
          "中央値〜Q3の区間にはデータが1件も含まれていない"
        ],
        "answerIndex": 0,
        "explanation": "四分位数はデータ個数を4等分する区切り点です。区間が長いほど同じ25%のデータが広く散らばっており（密度が低い）、短い区間ほど密集しています。"
      },
      {
        "question": "箱ひげ図を使う際に気をつけるべき弱点として、最も適切なものはどれか。",
        "choices": [
          "分布の山が2つに分かれている（二峰性）といった細かい形状の違いが箱の中に隠れて見えにくい点",
          "複数ラインや複数店舗の分布を同じグラフ上に並べて比較することができない点",
          "外れ値が存在するデータではグラフ自体を描画できない点"
        ],
        "answerIndex": 0,
        "explanation": "箱ひげ図は複数グループの比較や外れ値発見に強い反面、二峰性や細かい偏りの形は見えにくいため、必要に応じてヒストグラムやドットプロットを併用します。"
      }
    ],
    "related": {
      "prerequisites": [
        "mean-median-mode"
      ],
      "extensions": []
    },
    "workbench": "boxplot-five-number",
    "tableHeadings": [
      "グラフ・要約手法",
      "見える特徴",
      "外れ値への強さ",
      "現場での主な使い分け"
    ],
    "comparison": [
      [
        "箱ひげ図（五数要約）",
        "中央値・IQR・偏り・外れ値",
        "強い（四分位数ベース）",
        "複数ライン・shift・店舗の分布を横並び比較",
        "/guides/stat/boxplot"
      ],
      [
        "ヒストグラム",
        "山の数（二峰性）・細かい分布形",
        "確認しやすい",
        "単一工程の分布形状・規格外れの確認",
        null
      ],
      [
        "平均値±標準偏差グラフ",
        "中心と全体ばらつき",
        "弱い（外れ値に引っ張られる）",
        "正規分布に近い安定工程の要約",
        "/guides/stat/variance-standard-deviation"
      ],
      [
        "散布図",
        "2変数間の相関・外れ点",
        "視覚的に発見可能",
        "原因変数と結果変数の関係分析",
        null
      ]
    ]
  }
};
