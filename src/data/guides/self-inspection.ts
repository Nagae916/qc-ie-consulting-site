export default {
  "id": "self-inspection",
  "title": "自主検査（順次点検）",
  "href": "/guides/qc/self-inspection",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [
    "production"
  ],
  "registeredOn": "2026-12-27",
  "number": 139,
  "summary": "自主検査は作業者自身が自分の加工結果をその場で確認する方式であり、順次点検は次工程の作業者が前工程の出来栄えを受け取り時に確認して異常を即座に伝える方式です。",
  "unified_group": "検査・計測管理",
  "index": {
    "field": "quality",
    "theme": "process",
    "secondary": [],
    "themeTags": [
      "qms",
      "methods"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Self-Inspection / Successive Check"
    ]
  },
  "related": [
    {
      "id": "in-process-inspection",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "poka-yoke",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "qa-network",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "専任検査員による事後チェックに比べ、異常発生からフィードバックまでの時間差が極めて短く、連続不良を防ぎやすい。",
      "自主検査は「自分のミスを見落としやすい」弱点があるため、ポカヨケ治具や次工程での順次点検と組み合わせると信頼性が高まる。",
      "判断基準が曖昧だと形骸化するため、限度見本やワンタッチ治具で誰でも迷わず合否判定できる仕組みを整える。"
    ],
    "dialogue": {
      "kyu": "自分で作ったものを自分で検査する自主検査って、つい甘くなって不良を見逃さないかキュ？",
      "ai": "鋭い指摘ピヨ！だからこそ、誰でも一目で判定できる治具やポカヨケを整えたり、すぐ次の工程の人がチェックする順次点検を組み合わせたりして、思い込みによる見逃しを防ぐピヨ。"
    },
    "birdEyeTakeaway": "自主検査と順次点検は、異常の即時発見とフィードバックによって連続不良を断ち切る「工程内作り込み」の実践手法。",
    "certifications": [
      {
        "certId": "qc-kentei"
      },
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "自主検査や順次点検を現場で有効に機能させるための工夫として、最も適切なものはどれか？",
    "choices": [
      "判定基準を明確にした治具や限度見本を整え、次工程の順次点検やポカヨケと組み合わせる",
      "作業者の熟練度だけを信頼し、確認項目や合否基準は明文化せず各自の裁量に任せる",
      "異常が見つかってもラインを止めず、月末のまとめ会議まで報告を保留する"
    ],
    "explanation": "明確な判定基準・治具化と、見落としを補う順次点検やポカヨケの併用が自主検査を形骸化させない鍵です。",
    "answerIndex": 0
  }
};
