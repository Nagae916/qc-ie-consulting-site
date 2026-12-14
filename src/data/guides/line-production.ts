export default {
  "id": "line-production",
  "title": "ライン生産方式",
  "href": "/guides/engineer/line-production",
  "category": "production",
  "domainId": "production",
  "registeredOn": "2026-12-07",
  "number": 157,
  "summary": "回転寿司やベルトコンベアのように、部品が流れてくる前を1人ひとりが「ネジ締め専門」「検査専門」と分業して仕上げる方式。",
  "unified_group": "生産方式・トヨタ生産方式（TPS）",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning"
    ],
    "processTags": [
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Line Production"
    ]
  },
  "related": [
    {
      "id": "job-shop-production",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "cell-production",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "ライン生産方式",
    "english": "Line Production",
    "formalDefinition": "製品の加工・組立順序に沿って設備や作業者を直線状（コンベアなど）に配置し、各作業者が分業で単一・少数の工程を繰り返し担当することで、高い生産性と低コストを実現する大量生産方式。",
    "definitionSource": "JIS Z 8141（生産管理用語）・ビジネス・キャリア検定（生産管理）の生産方式解説に基づく。",
    "plainSummary": "回転寿司やベルトコンベアのように、部品が流れてくる前を1人ひとりが「ネジ締め専門」「検査専門」と分業して仕上げる方式。覚える作業が少ないので、同じものを速く大量に作るのが大得意です。",
    "certifications": [
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "line-production-concept",
      "lead": "ライン生産方式"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "個別生産・ロット生産・連続生産",
            "href": "/guides/engineer/job-shop-production"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "セル生産方式",
            "href": "/guides/engineer/cell-production"
          },
          {
            "label": "ラインバランシング（編成効率）（将来接続予定）"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "タクトタイムとサイクルタイム（将来接続予定）"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「人数を増やせば増やすほど速くなる」の誤解",
        "cueQuestion": "コンベアのライン生産なら、空いている工程をどんどん速くすれば、全体の生産数もどんどん増えるよね？",
        "aiAnswer": "ライン生産では、いちばん時間がかかる『ボトルネック工程』のペースに全体が縛られるんだ。他の工程だけ速くしても、ボトルネックの前に仕掛品が溜まるか、後ろの工程が手待ちになるだけ。全工程の作業時間を揃える『ラインバランシング』が命なんだよ。",
        "questionConclusion": "ボトルネックが全体速度を決める",
        "points": [
          "ライン生産の生産能力は、最も作業時間が長いボトルネック工程のサイクルタイムで決まる。",
          "各工程の作業時間を均等に近づける（編成効率を高める）ことで、手待ちロスと仕掛品の滞留を減らせる。"
        ],
        "questionFigure": {
          "asset": "line-production-q1",
          "alt": "速い工程をもっと速くしよう！"
        },
        "answerFigure": {
          "asset": "line-production-a1",
          "alt": "作業時間を均等に割り振る！　全体速度は最遅工程で決まる"
        }
      },
      {
        "perspective": "視点2：少品種大量には最強だが、急な需要変動に弱い",
        "cueQuestion": "分業できて新人でもすぐ覚えられるなら、どんな工場でもライン生産にしておけば安心じゃない？",
        "aiAnswer": "注文が半分に減ったときや、10種類の製品を少しずつ作りたいときを想像してみて。長いコンベアは1工程でも止まると全ラインが停止するし、生産量が減っても張り付き人員を減らしにくいんだ。そういう多品種・変動需要には『セル生産方式』が向いているんだよ。",
        "questionConclusion": "生産量が減ると人手が余る",
        "points": [
          "ライン生産は単能工でも習熟が早く大量生産コストが低いが、1工程のトラブルで全体が止まるリスクがある。",
          "需要変動や多品種小ロット化が進む現場では、セル生産方式や多品種混流生産との使い分けが重要。"
        ],
        "questionFigure": {
          "asset": "line-production-q2",
          "alt": "単能工で速く作れて最高！"
        },
        "answerFigure": {
          "asset": "line-production-a2",
          "alt": "変動・多品種ならセル生産へ！　少品種大量に強く、変動に弱い"
        }
      }
    ],
    "quizzes": [
      {
        "question": "ライン生産方式の主な長所として、最も適切なものはどれか。",
        "choices": [
          "作業を細分化して分業するため習熟が早く、少品種大量生産の単価を下げやすい",
          "1人の作業者が全工程を完結させるため、急な設計変更や1個単位の特注に強い",
          "1つの工程で設備トラブルが起きても、他の工程だけで完成品を継続出荷できる"
        ],
        "answerIndex": 0,
        "explanation": "ライン生産は作業を単純化・分業化できるため、単能工でも短期間で習熟でき、少品種大量生産における高い生産性と低コストを実現できます。"
      },
      {
        "question": "ライン生産方式において、全体の生産スピード（アウトプット量）を直接制約する要因として正しいものはどれか。",
        "choices": [
          "全工程の中で最も作業時間が長いボトルネック工程の所要時間",
          "全工程の中で最も作業時間が短い工程の所要時間",
          "ラインに配置されている作業者全員の勤続年数の平均値"
        ],
        "answerIndex": 0,
        "explanation": "直列に繋がったラインでは最も遅いボトルネック工程が全体のペースを決めるため、他工程の作業時間を揃えるラインバランシングが不可欠です。"
      }
    ],
    "related": {
      "prerequisites": [
        "job-shop-production"
      ],
      "extensions": [
        "cell-production"
      ]
    }
  }
};
