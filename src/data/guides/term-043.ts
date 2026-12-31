export default {
  "id": "term-043",
  "title": "リスクベース思考",
  "category": "quality",
  "summary": "リスクベース思考を、QMS、BCP、品質保証、重点管理の観点から整理します。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/engineer/risk-based-thinking",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "qms",
      "risk"
    ],
    "processTags": [
      "plan",
      "design",
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-039",
      "role": "companion",
      "reason": "組織の監督や承認を、重要なリスクから強める判断につなげられます。"
    },
    {
      "id": "term-096",
      "role": "companion",
      "reason": "検査記録が改変される可能性と影響を見て、独立確認などの対策を選べます。"
    },
    {
      "id": "term-097",
      "role": "companion",
      "reason": "納期と安全が衝突したとき、影響を先に見て判断の根拠を残せます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "リスクベース思考って、起きそうな悪いことを全部リストアップして禁止することキュ？",
      "ai": "ただ恐れて止めることではないピヨ。影響度と発生頻度の大きいリスクに優先して手を打つ一方、改善や新技術の『機会』もあわせて見極め、経営資源を賢く配分する考え方ピヨ。"
    },
    "birdEyeTakeaway": "リスクベース思考は問題発生後の対処に偏らず、計画段階から不確かさ（リスクと機会）を評価して優先度に応じた未然防止と資源配分を行うマネジメント姿勢。",
    "practicalPoints": [
      "すべてのリスクに同じ工数をかけるのではなく、影響度と発生可能性で優先順位を付けて対策の濃淡を決める。",
      "設計レビュー・工程変更・新規サプライヤー選定など日常の意思決定プロセスの中にリスク評価を組み込む。",
      "対策を打った後の残留リスクと有効性を追跡し、環境変化に応じて評価をアップデートする。"
    ]
  },
  "quiz": {
    "question": "同じ対策予算で複数のリスクに備えるとき、まず何を比べますか。",
    "choices": [
      "報告書に最初に載った順",
      "起きやすさと影響を踏まえた重要度",
      "対策を提案した人の役職"
    ],
    "answerIndex": 1,
    "explanation": "影響や起きやすさを見て、限られた対策を重要なリスクへ振り向けます。"
  }
};
