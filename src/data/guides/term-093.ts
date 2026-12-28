export default {
  "id": "term-093",
  "title": "サプライチェーン強靭化",
  "category": "production",
  "summary": "サプライチェーン強靭化は、災害・地政学変動・需要急変・サイバー障害などの衝撃を受けても供給を止めず、万一止まっても短時間で代替・復旧できるよう調達・生産・在庫・情報の構造を設計する取り組みです。",
  "domainId": "logistics",
  "registeredOn": null,
  "href": "/guides/engineer/supply-chain-resilience",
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
      "Supply Chain Resilience"
    ]
  },
  "related": [
    {
      "id": "term-086",
      "role": "companion",
      "reason": "代替供給の計画を試し、途絶後に必要な量を取り戻せるか確かめられます。"
    },
    {
      "id": "term-087",
      "role": "companion",
      "reason": "代わりの調達先へ切り替える条件・手順を、重要業務の継続計画に入れられます。"
    },
    {
      "id": "term-088",
      "role": "companion",
      "reason": "どの仕入先や物流が止まると影響が大きいか整理してから、代替手段を決められます。"
    }
  ],
  "quiz": {
    "question": "平時のコスト効率と有事の供給継続を両立する「サプライチェーン強靭化」のアプローチとして、最も適切なものはどれか？",
    "choices": [
      "影響度の高い重要部品を特定し、複数購買・代替生産・設計共通化・早期情報共有を組み合わせて備える",
      "すべての資材についてリスク評価を行わず、一律に数年分の過剰在庫を積み増す",
      "コスト削減のみを最優先し、重要部品も含めて単一地域の1社へ全面集約する"
    ],
    "explanation": "重要品目への選択と集中によって、複数調達・代替生産・可視化を組み合わせることがコストと耐性を両立する鍵です。",
    "answerIndex": 0
  },
  "secondaryDomains": [
    "management",
    "csr"
  ],
  "body": {
    "practicalPoints": [
      "「複数購買（マルチソーシング）」「生産拠点の分散・代替生産」「重要部品の戦略的安全在庫」「設計の共通化・モジュラー化」を組み合わせて冗長性を確保する。",
      "すべてを二重化すると平時のコストが膨らむため、SCMリスク評価で特定したクリティカル品目に絞ってメリハリ投資を行う。",
      "サプライヤーとの情報共有基盤を整え、異常兆候を早期検知して切替判断を迅速化する「可視性」と「俊敏性」が復旧速度を決める。"
    ],
    "dialogue": {
      "kyu": "サプライチェーン強靭化って、全部の部品をいつもの倍くらい在庫で抱えておけばいいってことキュ？",
      "ai": "全部を過剰在庫にすると保管コストや陳腐化で経営が苦しくなるピヨ。止まると致命的な重要部品に絞って、複数調達・設計共通化・戦略在庫・早期検知を組み合わせるのが賢い強靭化ピヨ。"
    },
    "birdEyeTakeaway": "サプライチェーン強靭化は重要品目に絞った複数調達・代替生産・可視化で、平時効率と有事の復旧力を両立させる。",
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
        "id": "term-088",
        "role": "prerequisite"
      },
      {
        "id": "term-086",
        "role": "companion"
      },
      {
        "id": "global-sourcing",
        "role": "companion"
      },
      {
        "id": "safety-stock",
        "role": "next"
      }
    ]
  }
};
