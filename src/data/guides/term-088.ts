export default {
  "id": "term-088",
  "title": "SCMリスク",
  "category": "production",
  "summary": "SCMリスクは、調達・生産・保管・輸送・販売に至るサプライチェーンの途絶や遅延、コスト急騰を引き起こす内外の変動要因を総称したもので、事前の棚卸しと影響度評価が不可欠です。",
  "domainId": "logistics",
  "registeredOn": null,
  "href": "/guides/engineer/scm-risk",
  "index": {
    "field": "production",
    "theme": "continuity",
    "secondary": [],
    "themeTags": [
      "risk",
      "logistics"
    ],
    "processTags": [
      "plan",
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "Supply Chain Risk"
    ]
  },
  "related": [
    {
      "id": "term-086",
      "role": "companion",
      "reason": "供給が途絶えそうな箇所を知れば、切替や復旧が必要な範囲を絞れます。"
    },
    {
      "id": "term-087",
      "role": "companion",
      "reason": "調達が止まったとき、どの業務から再開するかを供給の依存関係に沿って決められます。"
    },
    {
      "id": "term-089",
      "role": "companion",
      "reason": "企業間のデータやシステムへの依存を含めると、材料以外の途絶も見つけられます。"
    },
    {
      "id": "term-093",
      "role": "companion",
      "reason": "どの仕入先や物流が止まると影響が大きいか整理してから、代替手段を決められます。"
    }
  ],
  "quiz": {
    "question": "製造業がSCMリスクを棚卸しする際に、特に見落としやすく重要な確認対象はどれか？",
    "choices": [
      "一次取引先だけでなく、二次・三次サプライヤーや特定地域に集中している単一依存のボトルネック部品",
      "自社工場の事務所で使う文房具の購入先リストだけ",
      "過去に一度も遅延が起きていない国内近隣の汎用資材だけ"
    ],
    "explanation": "見かけ上は複数社購買でも、Tier 2以降の上流で特定工場や特定地域に集中しているケースが供給途絶の大きな原因になります。",
    "answerIndex": 0
  },
  "secondaryDomains": [
    "csr",
    "management"
  ],
  "body": {
    "practicalPoints": [
      "自然災害・地政学・感染症・港湾混雑などの「外部リスク」と、一社集中調達・過剰な在庫圧縮・情報分断などの「内部構造リスク」の両面で洗い出す。",
      "直接取引先（Tier 1）だけでなく、二次・三次サプライヤー（Tier 2以降）に潜む単一拠点依存（ボトルネック部品）を可視化することが重要。",
      "発生確率と事業停止時の影響度（復旧時間・売上影響）で優先順位を付け、対策コストとリスク低減効果のバランスを取る。"
    ],
    "dialogue": {
      "kyu": "うちは直接取引している部品メーカーがしっかりしているから、SCMリスクは心配ないキュ？",
      "ai": "そこが盲点になりやすいピヨ。直接の取引先が複数あっても、その先の二次・三次サプライヤーが同じ1工場に集中していると、一つの災害で全ラインが止まってしまうことがあるピヨ。"
    },
    "birdEyeTakeaway": "SCMリスクは外部災害だけでなく一社集中やTier 2以降の隠れた依存構造まで可視化し、影響度ベースで備える。",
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
        "id": "term-020",
        "role": "prerequisite"
      },
      {
        "id": "term-093",
        "role": "companion"
      },
      {
        "id": "term-101",
        "role": "companion"
      },
      {
        "id": "global-sourcing",
        "role": "next"
      }
    ]
  }
};
