export default {
  "id": "bayes-theorem",
  "title": "ベイズの定理（条件付き確率）",
  "href": "/guides/engineer/bayes-theorem",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 398,
  "summary": "ベイズの定理は、新しい検査結果や観測データ（証拠）が得られたときに、もともとの事前確率を論理的に更新して事後確率を算出する条件付き確率の法則です。",
  "unified_group": "確率分布・信頼性統計",
  "index": {
    "field": "data",
    "theme": "methods",
    "secondary": [],
    "themeTags": [
      "methods"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Bayes' Theorem"
    ]
  },
  "related": [
    {
      "id": "type1-type2-error",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "不良率や有病率がごく低い対象に検査を行うと、検査精度が高く見えても「陽性なのに実際は良品（偽陽性）」が想像以上に多くなる。",
      "事前の発生率（ベースレート）を無視して検査精度だけで判断する誤りを防ぐうえで極めて重要。",
      "品質検査の誤報率評価、迷惑メール判定、故障診断の確率更新など実務のデータ活用に広く使われる。"
    ],
    "dialogue": {
      "kyu": "精度99%の検査機で『不良』と判定されたら、99%の確率で本当に不良品なんだよねキュ？",
      "ai": "実はそうとは限らないピヨ！もともと不良がめったに出ない優秀な工程だと、わずかな誤判定（偽陽性）の件数のほうが本当の不良より多くなることがあるピヨ。ベイズの定理で事前確率も合わせて考えるのが大切ピヨ。"
    },
    "birdEyeTakeaway": "ベイズの定理は元の発生率（事前確率）と検査結果の両方を組み合わせて真の確率を更新し、誤報の見落としを防ぐ。",
    "certifications": [
      {
        "certId": "toukei-2"
      },
      {
        "certId": "ds-expert"
      }
    ]
  },
  "quiz": {
    "question": "不良率が極めて低い工程で自動検査機を運用する際、ベイズの定理が教えてくれる重要な視点はどれか？",
    "choices": [
      "検査機の精度が高くても、元の不良率が非常に低い場合は不良判定の中に良品の誤検出が多く含まれ得る",
      "検査機の精度さえ高ければ、元の不良率に関係なく不良判定はすべて確実に不良品である",
      "事前確率は一度設定したら、新しい検査データが得られても更新してはならない"
    ],
    "explanation": "ベースレート（事前確率）が極めて低い場合、わずかな偽陽性率でも陽性判定全体に占める誤検出の割合が高くなります。",
    "answerIndex": 0
  }
};
