export default {
  "id": "marginal-profit",
  "title": "限界利益と安全余裕率",
  "href": "/guides/engineer/marginal-profit",
  "category": "production",
  "domainId": "management",
  "secondaryDomains": [
    "production"
  ],
  "registeredOn": "2026-12-26",
  "number": 274,
  "summary": "限界利益は売上高から変動費を差し引いた「固定費の回収と利益創出に充てられる儲け」であり、安全余裕率は現在の売上が損益分岐点をどれだけ上回っているかを示す余裕度指標です。",
  "unified_group": "原価管理・管理会計・投資評価",
  "index": {
    "field": "production",
    "theme": "economics",
    "secondary": [],
    "themeTags": [
      "economics"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Contribution Margin & Margin of Safety"
    ]
  },
  "related": [
    {
      "id": "break-even-point",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "variable-vs-fixed-cost",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "direct-costing",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "pricing-strategy",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "製品別の意思決定では、固定費を配賦した後の利益だけでなく「1個売るごとにいくら限界利益が増えるか」が重要な判断軸になる。",
      "安全余裕率が高いほど、需要減少や価格下落が起きても赤字に転落しにくい経営の安定性を意味する。",
      "赤字に見える受注でも、遊休能力があり限界利益がプラスなら短期的には固定費回収に貢献するケースがある（ただし値崩れリスクに注意）。"
    ],
    "dialogue": {
      "kyu": "全部の費用を割り振ったら赤字の商品があるんだけど、すぐに販売中止にしたほうが得だキュ？",
      "ai": "ちょっと待ってピヨ！もしその商品をやめても工場の家賃などの固定費が減らないなら、限界利益がプラスの商品を切ると会社全体の利益はかえって減ることもあるピヨ。限界利益で見極めるのがプロピヨ。"
    },
    "birdEyeTakeaway": "限界利益は製品ごとの固定費回収力を、安全余裕率は赤字転落までの耐久力を示し、撤退や受注判断の誤りを防ぐ。",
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
    "question": "経営判断における「安全余裕率」が高い状態が意味することとして、最も適切なものはどれか？",
    "choices": [
      "現在の売上高が損益分岐点を大きく上回っており、多少の売上減少が起きても赤字になりにくい",
      "現在の売上高が損益分岐点を下回っており、すでに大幅な赤字が発生している",
      "工場の安全在庫が倉庫の収容上限に達し、出荷ができなくなっている"
    ],
    "explanation": "安全余裕率は（現在売上−損益分岐点売上）÷現在売上で表され、高いほど売上低下に対する経営の余裕度が大きい状態です。",
    "answerIndex": 0
  }
};
