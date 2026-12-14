export default {
  "id": "cell-production",
  "title": "セル生産方式",
  "href": "/guides/engineer/cell-production",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": ["logistics"],
  "registeredOn": "2026-12-07",
  "number": 158,
  "summary": "ラーメン屋台の店主が、1人で麺を茹でてスープを注ぎ盛り付けまで完結させるような仕組み。",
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
      "Cellular Manufacturing"
    ]
  },
  "related": [
    {
      "id": "line-production",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "term-050",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "セル生産方式",
    "english": "Cellular Manufacturing",
    "formalDefinition": "1人または少人数の多能工チームが、U字型や屋台型に配置された作業台（セル）の中で複数工程から完成までを一貫して担当する生産方式。多品種少量生産や需要変動への柔軟な対応力に優れる。",
    "definitionSource": "ビジネス・キャリア検定（生産管理）・経済産業省ものづくり白書等におけるセル生産方式（屋台方式・U字ライン方式）の定義に基づく。",
    "plainSummary": "ラーメン屋台の店主が、1人で麺を茹でてスープを注ぎ盛り付けまで完結させるような仕組み。コンベアを使わずU字の作業台で少人数が全工程を受け持つため、注文の増減や品種の切り替えに素早く対応できます。",
    "certifications": [
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "cell-production-concept",
      "lead": "セル生産方式"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "ライン生産方式",
            "href": "/guides/engineer/line-production"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "多能工化（スキルマップ）（将来接続予定）"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "多品種混流生産",
            "href": "/guides/engineer/mixed-model-production"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「コンベアをなくしたら遅くなるのでは？」の誤解",
        "cueQuestion": "コンベアを撤去して1人で何工程もやったら、分業より時間がかかって生産性が落ちるんじゃないの？",
        "aiAnswer": "確かに1工程あたりの反復スピードは分業に譲るけど、セル生産は工程間の運搬や手待ちロス、コンベア上の仕掛在庫がほぼゼロになるんだ。しかも1人で完結するから『誰が作ったか』の責任が明確になり、品質意識も高まりやすいんだよ。",
        "questionConclusion": "運搬・手待ち・仕掛ロスが消える",
        "points": [
          "セル生産は、工程間の運搬・手待ちロス・仕掛在庫を大幅に削減し、1個流しの短リードタイムを実現しやすい。",
          "1人または少人数で完成まで担当するため、品質への責任感や改善意欲が高まりやすい。"
        ],
        "questionFigure": {
          "asset": "cell-production-q1",
          "alt": "1人で全部やると遅くなりそう…"
        },
        "answerFigure": {
          "asset": "cell-production-a1",
          "alt": "ムダ時間削減でリードタイム短縮！　手待ちと運搬を消して全体効率UP"
        }
      },
      {
        "perspective": "視点2：「誰でもすぐ導入できる」わけではない—鍵は多能工化",
        "cueQuestion": "そんなにメリットがあるなら、明日からうちの工場もコンベアを撤去してセル生産に切り替えよう！",
        "aiAnswer": "形だけU字にしても、複数工程をこなせる『多能工』が育っていないと機能しないんだ。教育コストやスキルマップでの計画的な育成、さらに治具・部品棚の標準化（ポカヨケ含む）をセットで進めることが成功の条件だよ。",
        "questionConclusion": "多能工がいないとセルは回らない",
        "points": [
          "セル生産は需要の増減に合わせてセル数や投入人数を柔軟に調整（少人化）でき、多品種少量生産に強い。",
          "一方で、作業者の多能工化に向けた教育期間や、部品供給・治具配置の標準化が不可欠な前提条件となる。"
        ],
        "questionFigure": {
          "asset": "cell-production-q2",
          "alt": "とりあえず机をU字に並べてみた！"
        },
        "answerFigure": {
          "asset": "cell-production-a2",
          "alt": "多能工育成と標準化が土台！　多能工育成と治具標準化が必須"
        }
      }
    ],
    "quizzes": [
      {
        "question": "セル生産方式がライン生産方式と比べて優れている点として、最も適切なものはどれか。",
        "choices": [
          "需要変動や多品種少量生産に合わせて、人数や生産品目を柔軟に切り替えやすい",
          "1工程あたりの作業を極限まで単純化でき、新人を初日から単能工として配置できる",
          "大型コンベアによる一括搬送のため、同一製品の超大量生産コストが最も低くなる"
        ],
        "answerIndex": 0,
        "explanation": "セル生産はコンベアに縛られず少人数・多能工で完結するため、需要増減に応じた人員調整や多品種切り替えへの柔軟性に優れています。"
      },
      {
        "question": "セル生産方式を導入・定着させるうえで、現場に求められる重要な前提条件はどれか。",
        "choices": [
          "1人の作業者が複数の工程を正確にこなせるよう、計画的に多能工化を進めること",
          "作業者同士の連携を断つため、すべての工程を別々の工場建屋へ分散配置すること",
          "工程間の仕掛在庫を意図的に増やし、各作業者が好きな順番で加工できるようにすること"
        ],
        "answerIndex": 0,
        "explanation": "セル生産では1人または少人数で複数工程を担当するため、スキルマップ等を活用した計画的な多能工育成と作業・治具の標準化が不可欠です。"
      }
    ],
    "related": {
      "prerequisites": [
        "line-production"
      ],
      "extensions": [
        "term-050"
      ]
    }
  }
};
