export default {
  "id": "custom-spec-control",
  "title": "仕様変更管理（設計変更・特注対応）",
  "href": "/guides/engineer/custom-spec-control",
  "category": "quality",
  "domainId": "customer-service",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 342,
  "summary": "仕様変更管理（設計変更・特注対応）は、顧客からの仕様変更や設計改訂の依頼を受けた際、品質・コスト・納期・在庫への影響を事前に評価・承認し、関係部門へ確実に切り替える管理プロセスです。",
  "unified_group": "営業・CRM・顧客KPI",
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
      "Specification Change Control"
    ]
  },
  "related": [
    {
      "id": "term-046",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "make-to-order",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-018",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-095",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "口頭やメールだけで安易に仕様変更を受けると、旧図面のまま製造・誤出荷したり、手配済み部品が死蔵在庫化したりする重大トラブルを招く。",
      "設計変更通知（ECN/ECO）で変更理由・適用切替日（ロット）・旧部品の処理・価格改定の合意を一元管理する。",
      "変更点管理（4M変更）と連動させ、変更後の初回ロットでは初期流動管理や検査強化を行って品質事故を防ぐ。"
    ],
    "dialogue": {
      "kyu": "お客さんから『ここだけちょっと寸法を変えて』って電話が来たから、現場に直接伝えておいたキュ！",
      "ai": "それは品質トラブルと誤出荷の典型パターンピヨ！仕様変更は必ず公式ルート（設変通知）でコスト・納期・旧部品在庫・品質影響を確認し、図面と検査基準まで一斉に切り替えるのが鉄則ピヨ。"
    },
    "birdEyeTakeaway": "仕様変更管理は設計・調達・製造・品質・コストへの波及影響を事前審査し、図面・在庫・適用ロットを一元切替する防波堤。",
    "certifications": [
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "顧客からの仕様変更や設計変更（ECN/ECO）を安全に処理するための運用として、最も適切なものはどれか？",
    "choices": [
      "品質・コスト・納期・手配済み在庫への影響を関係部門で事前審査し、承認後に適用ロットと図面を一斉切替する",
      "スピード最優先のため、営業担当者が工場の作業者へ口頭で直接指示して即座に寸法を変更させる",
      "図面だけを変更し、検査基準書や調達部品の仕様書は次年度の棚卸しまで旧版のまま残す"
    ],
    "explanation": "仕様変更は多部門へ波及するため、影響評価・承認・切替タイミング管理・関連文書の同時更新が不可欠です。",
    "answerIndex": 0
  }
};
