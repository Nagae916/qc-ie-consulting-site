export default {
  "id": "frequency-severity-rate",
  "title": "度数率と強度率（労働災害指標）",
  "href": "/guides/engineer/frequency-severity-rate",
  "category": "csr",
  "domainId": "csr",
  "secondaryDomains": ["production"],
  "registeredOn": "2026-12-09",
  "number": 449,
  "summary": "労働時間を揃えて、「どれくらい頻繁に起きているか（度数率）」と「1回のケガがどれくらい重いか（強度率）」の2つのモノサシで安全レベルを測ります。",
  "unified_group": "労働安全衛生・人・働き方",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "risk"
    ],
    "processTags": [
      "plan"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Frequency Rate & Severity Rate"
    ]
  },
  "related": [
    {
      "id": "ohs-management",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "term-064",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "heinrichs-law",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "度数率と強度率（労働災害指標）",
    "english": "Frequency Rate & Severity Rate",
    "formalDefinition": "事業場の労働災害の発生状況を規模の違いを超えて比較するための2大KPI。延べ実労働時間100万時間あたりの死傷者数で「災害の発生頻度」を表すのが「度数率」、延べ実労働時間1,000時間あたりの労働損失日数で「災害の重さ（重篤度）」を表すのが「強度率」。",
    "definitionSource": "厚生労働省「労働災害動向調査」・ビジネス・キャリア検定（生産管理オペレーション）の安全衛生管理指標に基づく。",
    "plainSummary": "大工場と町工場を「事故の件数」だけで比べると不公平ですよね。そこで労働時間を揃えて、「どれくらい頻繁に起きているか（度数率）」と「1回のケガがどれくらい重いか（強度率）」の2つのモノサシで安全レベルを正確に測ります。",
    "certifications": [
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "frequency-severity-rate-concept",
      "lead": "度数率と強度率（労働災害指標）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "労働安全衛生マネジメント（ISO 45001）",
            "termId": "ohs-management"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "KPIマネジメント",
            "termId": "term-064"
          },
          {
            "label": "ハインリッヒの法則（1:29:300）",
            "termId": "heinrichs-law"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「事故件数が少ない工場の方が安全」という錯覚",
        "cueQuestion": "A工場は今年事故が4件、B工場は2件だったよ。件数が半分のB工場の方がずっと安全ってことだよね？",
        "aiAnswer": "工場の人数と稼働時間を見ないと比べられないよ！もしA工場は1,000人規模（延べ200万時間）で4件なら度数率は2.0だけど、B工場が100人規模（延べ20万時間）で2件なら度数率はなんと10.0（5倍も危険！）なんだ。労働時間で割る度数率にして初めてフェアに比べられるんだよ。",
        "questionConclusion": "規模を揃えない件数比較は不公平",
        "points": [
          "労働災害の単なる発生件数は従業員数や稼働時間によって大きく左右されるため、他工場や業界平均と比較できない。",
          "延べ実労働時間100万時間あたりに換算する「度数率」を使うことで、規模の異なる事業場同士を公平に比較できる。"
        ],
        "questionFigure": {
          "asset": "frequency-severity-rate-q1",
          "alt": "件数が少ないB工場の勝ち！"
        },
        "answerFigure": {
          "asset": "frequency-severity-rate-a1",
          "alt": "100万時間あたりに揃えると逆転！　労働時間で割って公平に比較する"
        }
      },
      {
        "perspective": "視点2：度数率だけ見ていると「一発で致命的な重大事故」を見落とす",
        "cueQuestion": "うちは今年、度数率が1.0以下で業界平均よりずっと低いから、安全対策はもう完璧だよね！",
        "aiAnswer": "気をつけて！もしその1件が『すり傷』ではなく『大けがや重大障害』だったら、度数率は低くても『強度率』は一気に跳ね上がるんだ。逆に強度率が低くても度数率が高い現場は、ハインリッヒの法則で言えば重大事故の予備軍。度数率（頻度）と強度率（重さ）は必ず2つセットで監視するんだよ。",
        "questionConclusion": "頻度だけではケガの重さが見えない",
        "points": [
          "度数率は「どれだけ頻繁に起きるか」、強度率は「どれだけ重大な被害か」という異なる側面を測るため、必ずセットで管理する。",
          "死亡・障害等級に応じた労働損失日数を用いることで、重大災害のインパクトを経営KPIとして正確に可視化できる。"
        ],
        "questionFigure": {
          "asset": "frequency-severity-rate-q2",
          "alt": "発生頻度が低いから安全バッチリ！"
        },
        "answerFigure": {
          "asset": "frequency-severity-rate-a2",
          "alt": "頻度と重さの両面を2軸で監視！　度数率×強度率の2軸で安全を測る"
        }
      }
    ],
    "quizzes": [
      {
        "question": "労働災害の指標である「度数率」と「強度率」がそれぞれ表す意味の組み合わせとして、正しいものはどれか。",
        "choices": [
          "度数率は災害の発生頻度を表し、強度率は災害による被害の重さ（重篤度）を表す",
          "度数率は災害の被害の重さを表し、強度率は災害の発生頻度を表す",
          "度数率は工場の稼働率を表し、強度率は機械設備の耐久強度を表す"
        ],
        "answerIndex": 0,
        "explanation": "度数率は延べ100万労働時間あたりの死傷者数（頻度）、強度率は延べ1,000労働時間あたりの労働損失日数（重さ）を表す安全管理の基本KPIです。"
      },
      {
        "question": "規模の異なる2つの工場の安全成績を比較するとき、単純な「年間事故件数」ではなく「度数率」を用いる理由として最も適切なものはどれか。",
        "choices": [
          "従業員数や稼働時間の違いを補正し、同じ労働時間あたりの発生頻度として公平に比較できるから",
          "重大事故を件数から除外して、軽傷の件数だけをカウントできるから",
          "計算に労働時間の記録が不要で、アンケートだけで算出できるから"
        ],
        "answerIndex": 0,
        "explanation": "人数や稼働時間が大きい工場ほど単純件数は増えやすいため、延べ実労働時間あたりの比率（度数率・強度率）に換算して初めて公平な比較や時系列評価が可能になります。"
      }
    ],
    "related": {
      "prerequisites": [
        "ohs-management"
      ],
      "extensions": [
        "term-064",
        "heinrichs-law"
      ]
    },
    "workbench": "frequency-severity-rate",
    "tableHeadings": [
      "指標",
      "測るもの",
      "分母の基準時間",
      "見抜ける現場の課題"
    ],
    "comparison": [
      [
        "度数率",
        "労働災害の発生頻度",
        "延べ100万実労働時間",
        "軽傷を含む事故・ヒヤリの起きやすさ",
        "/guides/engineer/frequency-severity-rate"
      ],
      [
        "強度率",
        "労働災害の重篤度（重さ）",
        "延べ1,000実労働時間",
        "重大事故・長期休業につながる危険源の深刻さ",
        "/guides/engineer/frequency-severity-rate"
      ],
      [
        "年千人率",
        "1年間・労働者1,000人あたりの死傷者数",
        "年間平均労働者数（1,000人）",
        "従業員規模ベースの分かりやすい発生率",
        null
      ],
      [
        "不休災害件数・ヒヤリ件数",
        "休業に至らない小さな異常",
        "月次・工程別件数",
        "度数率に表れる前の予兆（先行指標）",
        "/guides/engineer/hiyari-hatto"
      ]
    ]
  }
};
