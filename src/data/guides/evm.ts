export default {
  "id": "evm",
  "title": "EVM（アーンドバリュー管理）",
  "href": "/guides/engineer/evm",
  "category": "production",
  "domainId": "management",
  "secondaryDomains": [
    "production"
  ],
  "registeredOn": "2026-12-27",
  "number": 287,
  "summary": "EVM（アーンドバリュー管理）は、プロジェクトの「予定出来高（PV）」「実績出来高（EV）」「実コスト（AC）」を共通の金額（または工数）尺度で統合し、進捗とコストのズレを同時に診断する手法です。",
  "unified_group": "プロジェクト管理・業務改革",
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
      "Earned Value Management"
    ]
  },
  "related": [
    {
      "id": "pert-cpm",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "cost-variance-analysis",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "予算消化率だけを見ると「お金を使っていない＝順調」と誤認しやすいが、出来高（EV）と比べることで作業遅れを見抜ける。",
      "スケジュール効率（SPI）とコスト効率（CPI）を定点観測することで、完了時の最終コストや納期遅れを早期予測できる。",
      "WBSで明確な完了基準を設定しておかないと出来高（EV）が主観的になるため、事前のWBS設計とセットで運用する。"
    ],
    "dialogue": {
      "kyu": "予算の半分しか使っていないから、うちのプロジェクトはコスト面で大成功だキュ！",
      "ai": "ちょっと待ってピヨ！もし作業自体が全体の3割しか終わっていないなら、実は予算オーバーかつ大幅遅延ピヨ。EVMで予定・出来高・実コストの3つを並べて初めて本当の状態が見えるピヨ。"
    },
    "birdEyeTakeaway": "EVMは予定・出来高・実コストを同じ尺度で比較し、見かけの予算消化に騙されず進捗遅れとコスト超過を早期検知する。",
    "certifications": [
      {
        "certId": "it-passport"
      },
      {
        "certId": "pe-ie"
      }
    ]
  },
  "quiz": {
    "question": "プロジェクト管理にEVM（アーンドバリュー管理）を導入する最大の利点として、最も適切なものはどれか？",
    "choices": [
      "予定・出来高・実コストを共通尺度で比較し、進捗の遅れとコスト超過を客観的かつ早期に把握できること",
      "作業の出来高を測定せず、使った予算の少なさだけでプロジェクトの成功を判定できること",
      "スケジュール管理を廃止し、プロジェクト終了後の決算だけで採算を確認できること"
    ],
    "explanation": "EVMは出来高（EV）を軸にスケジュール差異とコスト差異を同時に可視化し、完了予測と早期是正を可能にします。",
    "answerIndex": 0
  }
};
