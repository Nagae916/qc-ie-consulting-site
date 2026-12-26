export default {
  "id": "standard-time",
  "title": "標準時間（正味時間・余裕率）",
  "href": "/guides/qc/standard-time",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 174,
  "summary": "標準時間は、規定の作業方法・設備・環境のもとで、標準的な熟練度の作業者が無理のない正常ペースで1単位の作業を完了するのに要する時間であり、「正味時間＋余裕時間」で構成されます。",
  "unified_group": "作業管理・IE・レイアウト",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Standard Time"
    ]
  },
  "related": [
    {
      "id": "work-measurement",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "pts-method",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "standard-vs-actual-cost",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "観測時間にペース補正（レイティング）を掛けた「正味時間」へ、疲労・用達・作業余裕などを示す「余裕率」を加えて算出する。",
      "余裕率の掛け方には「内掛け法」と「外掛け法」の2通りがあり、社内で定義を統一しておかないと計算がズレる。",
      "設備更新や作業方法の改善を行ったら標準時間も改訂しないと、能率指標や原価計算が実態と乖離する。"
    ],
    "dialogue": {
      "kyu": "ストップウォッチで測った1回分の作業時間がそのまま標準時間になるんじゃないのキュ？",
      "ai": "そのままではダメピヨ！測った人のペースを標準へ補正して『正味時間』を出し、さらに休憩やトイレ・ちょっとした段取りの『余裕時間』を加えて、1日中無理なく続けられる標準時間にするピヨ。"
    },
    "birdEyeTakeaway": "標準時間はレイティング済みの正味時間に適切な余裕時間を加えて算出し、計画・見積もり・能率管理の共通基準とする。",
    "certifications": [
      {
        "certId": "biz-career-production"
      },
      {
        "certId": "sme-consultant"
      }
    ]
  },
  "quiz": {
    "question": "標準時間の構成要素である「正味時間」と「余裕時間」の考え方として、最も適切なものはどれか？",
    "choices": [
      "正常ペースへ補正した正味時間に、疲労・用達・作業上の不可避な遅れを見込んだ余裕時間を加えて設定する",
      "作業者の疲労や用達時間は一切認めず、正味時間だけをそのまま標準時間とする",
      "一度設定した標準時間は、治具の導入や工程改善を行っても二度と改訂しない"
    ],
    "explanation": "標準時間は正味時間と適正な余裕時間で構成され、作業方法が変わった際には改訂して最新状態に保ちます。",
    "answerIndex": 0
  }
};
