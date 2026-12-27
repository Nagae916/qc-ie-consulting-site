export default {
  "id": "service-blueprint",
  "title": "サービスブループリント",
  "href": "/guides/engineer/service-blueprint",
  "category": "quality",
  "domainId": "customer-service",
  "secondaryDomains": [],
  "registeredOn": "2026-12-27",
  "number": 352,
  "summary": "サービスブループリントは、時系列の顧客行動に対して、顧客から見える窓口対応（フロントステージ）、見えない裏方業務（バックステージ）、支援プロセスを層別に描き出し、サービス全体の設計図として可視化する手法です。",
  "unified_group": "サービス品質・クレーム・保守サポート",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "plan",
      "service"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Service Blueprint"
    ]
  },
  "related": [
    {
      "id": "customer-journey-map",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "service-characteristics",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "「相互作用の線（顧客と現場の接点）」と「可視性の線（顧客から見える領域と見えない領域の境界）」を引くことで、体験の詰まりや裏方のボトルネックが一目でわかる。",
      "カスタマージャーニーマップが顧客視点の体験に焦点を当てるのに対し、ブループリントはそれを支える社内業務とシステムまで繋げて設計する。",
      "待ち時間が発生しやすい箇所やミスが起きやすい失敗ポイント（フェイルポイント）を事前に特定し、標準手順やIT化で対策を打てる。"
    ],
    "dialogue": {
      "kyu": "カスタマージャーニーマップを作ったのに、現場のオペレーションがなかなか改善しないキュ……。",
      "ai": "顧客の体験と裏方の業務をつなぐのがサービスブループリントピヨ！顧客から見える接客だけでなく、バックステージの在庫確認やシステム連携まで一枚の設計図にすると、どこで詰まっているかがはっきり見えるピヨ。"
    },
    "birdEyeTakeaway": "サービスブループリントは顧客体験と社内オペレーションを可視性の線でつなぎ、サービス品質のボトルネックを設計段階で潰す工程図。",
    "certifications": [
      {
        "certId": "sme-consultant"
      },
      {
        "certId": "service-engineering"
      }
    ]
  },
  "quiz": {
    "question": "サービスブループリントがカスタマージャーニーマップと大きく異なる強みとして、最も適切なものはどれか？",
    "choices": [
      "顧客の行動だけでなく、それを支える窓口対応・裏方業務・支援プロセスまで一連の設計図として可視化できる",
      "社内業務は一切描かず、競合他社の広告キャッチコピーだけを比較できる",
      "一度作成したら改訂してはならず、永遠に同じ業務手順を固定できる"
    ],
    "explanation": "サービスブループリントは顧客行動に連動するフロントステージ・バックステージ・支援プロセスを構造化して業務設計へつなげる点が強みです。",
    "answerIndex": 0
  }
};
