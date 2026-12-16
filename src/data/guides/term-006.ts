export default {
  "id": "term-006",
  "title": "生産計画",
  "featuredOnMap": true,
  "category": "production",
  "summary": "需要と能力を踏まえて生産量と時期を決める",
  "domainId": "production",
  "registeredOn": null,
  "href": "/guides/engineer/production-planning",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning",
      "logistics"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "入門",
    "aliases": [
      "生産管理"
    ]
  },
  "related": [
    {
      "id": "term-018",
      "role": "companion",
      "reason": "作る台数が決まると、BOMの員数を掛けて部品の総所要量を出せます。"
    },
    {
      "id": "term-019",
      "role": "companion",
      "reason": "製品を作る計画から、部品をいつどれだけ手配するかへ進めます。"
    },
    {
      "id": "term-057",
      "role": "companion",
      "reason": "受注や在庫のデータを共有すれば、生産計画と他部門の数字を照合できます。"
    },
    {
      "id": "term-049",
      "role": "companion",
      "reason": "需要と能力から作る数量を決めた後、品種と数量の偏りをどうならすか考えられます。"
    }
  ],
  "platform": {
    "format": "compact",
    "term": "生産計画",
    "english": "Production Planning",
    "plainSummary": "需要と能力を踏まえて生産量と時期を決める",
    "formalDefinition": "顧客の受注や需要予測をもとに、「どの製品を」「いつ」「どれだけ」「どの設備・人員で作るか」を期間別に組み立て、納期遵守・在庫適正化・負荷平準化を両立させる計画プロセス。",
    "definitionComparisons": [
      [
        "押さえる3階層",
        "数ヶ月〜年単位で設備や人員能力を確保する「大日程計画」、週〜月単位で基準生産計画（MPS）と資材手配を決める「中日程計画」、日〜時間単位で作業順序と工程管理を回す「小日程計画」。"
      ]
    ],
    "certifications": [],
    "diagram": {
      "kind": "illustration",
      "asset": "production-planning",
      "lead": "大日程 → 中日程 → 小日程",
      "alt": "大日程（数ヶ月・能力と人手確保）→ 中日程（週・月・MPSと資材手配）→ 小日程（日・時間・工程管理と現場指示）。需要（受注・予測）と供給能力（設備・人員）のバランス調整"
    },
    "dialogue": [
      {
        "perspective": "視点1：現場・工程管理の目線",
        "cueQuestion": "生産計画って、月の最初に「今月は何個作る」って予定表を配ったら終わりじゃないのキュ？\nどうせ途中で特急注文が入るから、細かく決めても崩れる気がするキュ。",
        "aiAnswer": "計画は配ってからが本番で、大・中・小の3段階で解像度を上げながら修正し続けるものピヨ！\n数ヶ月先の大日程で人員や設備の枠を押さえ、直前の小日程で日々の工程管理と実績ズレを調整するから、特急注文が来ても現場がパニックにならずに済むピヨ。",
        "points": [
          "計画（Plan）と現場の工程管理（Do・Check・Action）を切り離さず、予実差を即座にフィードバックする仕組みが納期遵守の鍵です。"
        ]
      },
      {
        "perspective": "視点2：経営・人手不足対応の目線",
        "cueQuestion": "営業から来た注文を全部そのまま計画に詰め込めば、売上が一番伸びるんじゃないのかキュ？\n断るのはもったいない気がするキュ。",
        "aiAnswer": "設備や人手の能力を超えた計画は、残業と仕掛在庫ばかり増えて結局納期遅れになるピヨ！\n人手不足の時代だからこそ、ボトルネック工程の能力上限を基準に負荷を平準化し、営業・購買・製造で現実的な生産枠を合意するのが経営を守る計画ピヨ。",
        "points": [
          "需要と供給能力のギャップを「気合と残業」で埋める計画は破綻します。能力制約を前提にした平準化と外注・多能工の事前手配が不可欠です。"
        ]
      }
    ],
    "practice": [
      "大・中・小日程の連動運用：長期の設備・人員手配（大日程）と、週次の資材手配（中日程）、==日次の作業指示（小日程）==をつなげて欠品と仕掛増を防ぐ。",
      "負荷と能力の平準化：繁閑差が大きい多品種生産で、ボトルネック工程の==負荷山積み・山崩し==を行い、人手不足下でも安定した稼働を維持する。",
      "S&OP（製販統合会議）のハブ：営業の販売予測、購買の部材リードタイム、工場の生産能力を一つの計画へ統合し、==全社最適の在庫と納期==を設計する。"
    ],
    "quizzes": [
      {
        "question": "生産計画を大日程・中日程・小日程の三段階に分けて立案する理由として、最も適切なものはどれですか。",
        "choices": [
          "長期の能力確保から短期の作業順序まで、時間の近さに合わせて意思決定の粒度を変えるため",
          "同じ計画表を三つの部署で別々に作成し、一番目標数値が高い案を採用するため",
          "一度決めた年間計画を現場の都合で一切変更させず、毎日同じ数量だけ生産させるため"
        ],
        "answerIndex": 0,
        "explanation": "生産計画は遠い将来ほど大枠の能力・人員確保に集中し、直前に近づくにつれて資材手配や日々の作業順序へと具体化することで、変化に強く破綻しない運用を実現します。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "BOM",
            "termId": "term-018"
          },
          {
            "label": "工程管理",
            "termId": "term-007"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "生産計画",
            "termId": "term-006"
          },
          {
            "label": "MRP",
            "termId": "term-019"
          },
          {
            "label": "平準化",
            "termId": "term-049"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "EOQ",
            "termId": "term-206"
          },
          {
            "label": "TOC理論",
            "termId": "term-094"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "S&OP",
            "termId": "term-095"
          },
          {
            "label": "スケジューリング・APS",
            "termId": "term-100"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-018",
        "term-007"
      ],
      "extensions": [
        "term-206",
        "term-094",
        "term-095",
        "term-100"
      ]
    }
  }
};
