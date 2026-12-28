export default {
  "id": "term-092",
  "title": "物流制約",
  "category": "production",
  "summary": "物流制約は、トラックドライバー不足や労働時間規制、倉庫スペース・荷役能力・積載率の上限などにより、従来のリードタイムや小口多頻度配送が維持できなくなる供給能力上のボトルネックを指します。",
  "domainId": "logistics",
  "registeredOn": null,
  "href": "/guides/engineer/logistics-constraints",
  "index": {
    "field": "production",
    "theme": "logistics",
    "secondary": [],
    "themeTags": [
      "logistics",
      "risk"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "Logistics Constraints"
    ]
  },
  "related": [
    {
      "id": "term-032",
      "role": "companion",
      "reason": "使える車両や時間が限られるとき、代替輸送でも吸収できない区間が見えます。"
    },
    {
      "id": "term-034",
      "role": "companion",
      "reason": "物流責任者の判断に、配車だけでなく拠点・荷役などの制約を入れられます。"
    },
    {
      "id": "term-035",
      "role": "companion",
      "reason": "物流能力の不足を、荷待ち、走行時間、車両不足のどこで起きたかに分けられます。"
    }
  ],
  "quiz": {
    "question": "荷主企業が物流制約（輸送能力不足）を緩和するために取る施策として、最も適切なものはどれか？",
    "choices": [
      "一貫パレチゼーションやバース予約で荷待ち・荷役時間を減らし、共同配送や発注ロット集約を進める",
      "ドライバーの待機時間が増えるのを承知で、当日締切の小口緊急配送をさらに増やす",
      "輸送条件の見直しはすべて運送会社に丸投げし、自社の発注ルールや出荷形態は一切変えない"
    ],
    "explanation": "荷待ち・荷役時間の削減と積載効率向上は、荷主側の発注・出荷ルール見直しとセットで進めることで大きな効果が出ます。",
    "answerIndex": 0
  },
  "secondaryDomains": [
    "production",
    "csr"
  ],
  "body": {
    "practicalPoints": [
      "「注文すれば翌日いつでも届く」前提を見直し、荷待ち・荷役時間の短縮（パレチゼーションやバース予約）を荷主側からも進める必要がある。",
      "リードタイムの延長合意、発注ロットの集約、共同配送やモーダルシフトなど、輸送モードと商習慣の両面から積載効率を引き上げる。",
      "生産計画や在庫配置（拠点分散・在庫最適化）と輸配送計画を連動させ、物流制約を前提としたサプライチェーン全体最適へ切り替える。"
    ],
    "dialogue": {
      "kyu": "物流制約って運送会社さんの問題だから、メーカーや荷主側がやることは特にないんじゃないキュ？",
      "ai": "荷主の急な小口発注や長時間の荷待ちこそが輸送能力を圧迫している原因の一つピヨ。パレット統一やリードタイム見直し、共同配送など荷主と運送会社が一体で動くことが不可欠ピヨ。"
    },
    "birdEyeTakeaway": "物流制約は「運べる前提」を改め、荷役効率化・共同配送・リードタイム見直しで輸送能力を最大化する経営課題。",
    "certifications": [
      {
        "certId": "pe-ie"
      },
      {
        "certId": "biz-career-production"
      }
    ],
    "skillTree": [
      {
        "id": "term-035",
        "role": "prerequisite"
      },
      {
        "id": "palletization",
        "role": "companion"
      },
      {
        "id": "joint-delivery",
        "role": "companion"
      },
      {
        "id": "term-032",
        "role": "next"
      }
    ]
  }
};
