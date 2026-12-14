export default {
  "id": "term-086",
  "title": "レジリエンス",
  "category": "production",
  "summary": "レジリエンスについて、災害、需要急変、地政学リスク、サイバー攻撃に対して止まりにくく早く復旧する能力として整理します。",
  "domainId": "csr",
  "secondaryDomains": ["logistics"],
  "registeredOn": null,
  "href": "/guides/engineer/resilience",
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
    "level": "応用",
    "aliases": [
      "レジリエンス"
    ]
  },
  "related": [
    {
      "id": "term-087",
      "role": "companion",
      "reason": "回復できる供給網にするため、必要な業務と再開手順を具体的に決められます。"
    },
    {
      "id": "term-088",
      "role": "companion",
      "reason": "供給が途絶えそうな箇所を知れば、切替や復旧が必要な範囲を絞れます。"
    },
    {
      "id": "term-089",
      "role": "companion",
      "reason": "システム停止時の代替手順を試すことで、実際に回復できる時間を確認できます。"
    },
    {
      "id": "term-093",
      "role": "companion",
      "reason": "代替供給の計画を試し、途絶後に必要な量を取り戻せるか確かめられます。"
    }
  ],
  "quiz": {
    "question": "供給が止まったときのレジリエンスを高める施策は？",
    "choices": [
      "平時の単価だけで一社に集約する",
      "復旧までの時間を記録しない",
      "代わりの供給や輸送へ切り替え、回復に必要な時間を事前に確かめる"
    ],
    "answerIndex": 2,
    "explanation": "途絶を防ぐだけでなく、止まった後も重要な機能を立て直せるようにします。"
  }
};
