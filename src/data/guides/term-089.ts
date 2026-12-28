export default {
  "id": "term-089",
  "title": "サイバー・外乱対応",
  "category": "production",
  "summary": "サイバー・外乱対応は、ランサムウェア攻撃やシステム障害、通信途絶、取引先経由のサプライチェーン攻撃といったデジタル・外部環境の外乱に対し、被害の封じ込めから代替運用・早期復旧までを設計する取り組みです。",
  "domainId": "csr",
  "registeredOn": null,
  "href": "/guides/engineer/cyber-disruption-response",
  "index": {
    "field": "production",
    "theme": "continuity",
    "secondary": [],
    "themeTags": [
      "risk",
      "digital"
    ],
    "processTags": [
      "plan",
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "Cyber & Disruption Response"
    ]
  },
  "related": [
    {
      "id": "term-086",
      "role": "companion",
      "reason": "システム停止時の代替手順を試すことで、実際に回復できる時間を確認できます。"
    },
    {
      "id": "term-087",
      "role": "companion",
      "reason": "サイバー障害などを前提に、出荷を継続する手順や連絡経路を決められます。"
    },
    {
      "id": "term-088",
      "role": "companion",
      "reason": "企業間のデータやシステムへの依存を含めると、材料以外の途絶も見つけられます。"
    },
    {
      "id": "term-024",
      "role": "companion",
      "reason": "出荷システムが止まった場面も想定し、代替手段や必要な在庫を検討できます。"
    }
  ],
  "quiz": {
    "question": "製造業や物流現場におけるサイバー・外乱対応（システム停止への備え）として、最も適切なものはどれか？",
    "choices": [
      "ITと工場OTのネットワーク分離、オフラインバックアップの確保、停止時の縮退運転手順を事前に整備し訓練する",
      "ウイルス対策ソフトだけを導入し、受発注システム停止時の代替運用やバックアップ復旧訓練は行わない",
      "ランサムウェア感染が疑われたら、原因を切り分けずに全工場のサーバーをそのまま再接続する"
    ],
    "explanation": "侵入拡大を防ぐネットワーク分離、暗号化されないオフラインバックアップ、暫定運用（縮退運転）の訓練が実効性の高い対策です。",
    "answerIndex": 0
  },
  "secondaryDomains": [
    "logistics",
    "data"
  ],
  "body": {
    "practicalPoints": [
      "工場の制御系（OT）とオフィス系（IT）が接続されるほど攻撃の影響が生産停止へ直結するため、ネットワーク分離と権限管理が前提になる。",
      "取引先や子会社を経由した侵入も多いため、自社単独ではなくサプライチェーン全体でのセキュリティ基準と緊急連絡網を整える。",
      "完全停止を想定したオフラインバックアップの保持、紙や最小構成での暫定出荷手順（縮退運転）、定期的な復旧訓練が復旧時間を左右する。"
    ],
    "dialogue": {
      "kyu": "地震や台風向けのBCPがあるから、サイバー攻撃やシステム障害も同じ手順で対応できるキュ？",
      "ai": "サイバー攻撃は物理的な建物が無事でも、受発注や生産制御が一斉に止まり、しかも原因調査が終わるまで安易に再起動できない点が違うピヨ。ネットワーク隔離やオフライン復旧まで専用の備えが必要ピヨ。"
    },
    "birdEyeTakeaway": "サイバー・外乱対応はIT・OT分離とオフライン復旧・縮退運転を組み合わせ、システム停止時でも事業を守る備え。",
    "certifications": [
      {
        "certId": "pe-ie"
      }
    ],
    "skillTree": [
      {
        "id": "term-087",
        "role": "prerequisite"
      },
      {
        "id": "term-086",
        "role": "companion"
      },
      {
        "id": "term-088",
        "role": "companion"
      },
      {
        "id": "term-093",
        "role": "next"
      }
    ]
  }
};
