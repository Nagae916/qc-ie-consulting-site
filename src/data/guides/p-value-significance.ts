export default {
  "id": "p-value-significance",
  "title": "p値と有意水準（検出力・効果量）",
  "href": "/guides/engineer/p-value-significance",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 408,
  "summary": "p値は「帰無仮説が正しいと仮定したとき、観測データ以上に極端な結果が出る確率」であり、有意水準との比較だけでなく、実務的な差の大きさ（効果量）や検出力と併せて解釈します。",
  "unified_group": "推定・検定・実験計画法",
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
      "p-value, Significance Level & Effect Size"
    ]
  },
  "related": [
    {
      "id": "term-017",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "type1-type2-error",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "p値が小さいからといって「現場で意味のある大きな改善効果」とは限らない（サンプル数が膨大ならごく小さな差でも有意になる）。",
      "逆にp値が有意水準を上回っても「差がゼロである証明」ではなく、サンプル不足（検出力不足）で見逃している可能性もある。",
      "実務の意思決定では「p値（偶然で起きにくいか）」「効果量（どれくらい効くか）」「信頼区間（幅はどれくらいか）」の3点セットで判断する。"
    ],
    "dialogue": {
      "kyu": "検定したらp値が0.05未満で『統計的に有意』になったよ！現場でも大成功のすごい改善だキュ！",
      "ai": "ちょっと待ってピヨ！データが何万件もあると、現場では意味がない0.01ミリの差でもp値は小さくなるピヨ。p値だけで喜ばず『効果量（実用上の差の大きさ）』と信頼区間を必ずセットで確認するピヨ！"
    },
    "birdEyeTakeaway": "p値は偶然性の指標に過ぎないため、統計的有意性だけで判断せず効果量・信頼区間・検出力と合わせて実務的価値を見極める。",
    "certifications": [
      {
        "certId": "toukei-2"
      },
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "データ分析における「p値」と「効果量」の正しい解釈として、最も適切なものはどれか？",
    "choices": [
      "サンプル数が大きいとわずかな差でも統計的に有意になり得るため、p値に加えて実務的な差の大きさを示す効果量も確認する",
      "p値が有意水準を下回れば、サンプル数に関係なく必ず現場で劇的な改善効果があることを意味する",
      "p値は「帰無仮説が正しい確率」そのものを表している"
    ],
    "explanation": "p値は帰無仮説のもとでデータが得られる確率であり、実用上の重要度は効果量や信頼区間と併せて判断します。",
    "answerIndex": 0
  }
};
