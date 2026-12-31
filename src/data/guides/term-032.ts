export default {
  "id": "term-032",
  "title": "モーダルシフト",
  "category": "production",
  "summary": "モーダルシフトを、物流効率化、脱炭素、ドライバー不足、SCM設計の観点から整理します。",
  "domainId": "logistics",
  "secondaryDomains": ["csr"],
  "registeredOn": null,
  "href": "/guides/engineer/modal-shift",
  "index": {
    "field": "production",
    "theme": "logistics",
    "secondary": [],
    "themeTags": [
      "logistics",
      "sustainability"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "モーダルシフト"
    ]
  },
  "related": [
    {
      "id": "term-034",
      "role": "companion",
      "reason": "輸送手段の変更は一部門で決められないため、荷主と物流部門をまたぐ調整が必要です。"
    },
    {
      "id": "term-035",
      "role": "companion",
      "reason": "トラックの能力不足に対して、鉄道や船に移せる区間を具体的に考えられます。"
    },
    {
      "id": "term-092",
      "role": "companion",
      "reason": "使える車両や時間が限られるとき、代替輸送でも吸収できない区間が見えます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "長距離トラックを鉄道や船に変えれば、すぐに運賃もCO2も半分になるキュ？",
      "ai": "環境負荷や長距離ドライバー負荷の軽減効果は大きいけれど、発着駅の積み替え手間やダイヤ制約でリードタイムが延びやすいピヨ。荷姿の標準化や納期設計とセットで進めるのが鍵ピヨ。"
    },
    "birdEyeTakeaway": "モーダルシフトは幹線輸送をトラック中心から鉄道・内航海運へ転換し、CO2排出削減と長距離輸送力の持続性確保を両立する物流構造改革。",
    "practicalPoints": [
      "500km超の中長距離・定時性が高い幹線ルートなど、鉄道・船舶の優位性が活きる輸送区間から優先的に選定する。",
      "発着拠点での積み替えロスを減らすため、コンテナやパレットの規格統一とリードタイム余裕の確保を行う。",
      "単独荷主で物量が足りない場合は、同業・異業種との共同輸送を組み合わせて積載効率を高める。"
    ]
  },
  "quiz": {
    "question": "モーダルシフトに当たる例はどれですか。",
    "choices": [
      "同じトラックの荷札を替える",
      "倉庫の棚番を変更する",
      "長距離の幹線輸送をトラックから鉄道に替える"
    ],
    "answerIndex": 2,
    "explanation": "輸送手段の変更なので、積み替えや端末区間も含めて比較します。"
  }
};
