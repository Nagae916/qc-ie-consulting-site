export default {
  "id": "term-088",
  "title": "SCMリスク",
  "category": "production",
  "summary": "供給網のどこで調達・生産・配送が途切れうるかを見極める。",
  "domainId": "logistics",
  "registeredOn": null,
  "href": "/guides/engineer/resilience#scm-risk",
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
    "aliases": []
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
    "question": "主要部材を一社から買っている場合のSCMリスクは？",
    "choices": [
      "一社と契約すれば供給が必ず安定する",
      "その仕入先が止まると代替がなく、後続の生産も止まりやすい",
      "工場の在庫は常に増える"
    ],
    "answerIndex": 1,
    "explanation": "供給の依存関係をたどると、どこで一つの停止が全体に伝わるかを確認できます。"
  }
};
