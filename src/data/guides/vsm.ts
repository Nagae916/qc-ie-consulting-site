export default {
  "id": "vsm",
  "title": "バリューストリームマップ（VSM）",
  "href": "/guides/engineer/vsm",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 179,
  "summary": "バリューストリームマップ（VSM：価値の流れ図）は、原材料の調達から製品が顧客へ届くまでの「モノの流れ」と「情報の流れ」を1枚の図に描き出し、全体リードタイムと滞留のムダを可視化する手法です。",
  "unified_group": "作業管理・IE・レイアウト",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Value Stream Mapping"
    ]
  },
  "related": [
    {
      "id": "process-chart-symbols",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-023",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "seven-wastes",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-048",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "各工程の正味加工時間（付加価値時間）と工程間の在庫滞留時間（非付加価値時間）を並べて描くと、リードタイムの大半が待ち時間だと一目でわかる。",
      "「現状図（Current State）」で問題点を全員で共有したうえで、あるべき「将来図（Future State）」と改善実行計画を描く。",
      "個別工程の局所最適化ではなく、受注情報から出荷までのサプライチェーン全体最適（リーン生産）を進める強力なツール。"
    ],
    "dialogue": {
      "kyu": "各工程の加工時間は合計30分なのに、お客さんへ届くまで2週間もかかっている理由が分からないキュ！",
      "ai": "VSM（バリューストリームマップ）を描くと一発で正体がわかるピヨ！モノの流れと一緒に『発注や指示の情報の流れ』と『工程間の在庫の山』を1枚に並べると、2週間のほとんどが待ち時間だと丸見えになるピヨ。"
    },
    "birdEyeTakeaway": "VSMはモノと情報の流れを1枚に俯瞰し、正味加工時間と膨大な滞留時間の差を可視化して全体最適のリードタイム短縮を導く。",
    "certifications": [
      {
        "certId": "biz-career-production"
      },
      {
        "certId": "pe-ie"
      }
    ]
  },
  "quiz": {
    "question": "バリューストリームマップ（VSM）を作成する最大の狙いとして、最も適切なものはどれか？",
    "choices": [
      "原材料から顧客納品までのモノと情報の流れ・滞留時間を俯瞰し、全体リードタイム短縮の改善点を特定すること",
      "特定の一工程の機械速度だけを細かく記録し、前後工程の在庫や情報伝達は省略すること",
      "現状図をきれいに清書して壁に掲示するだけで、将来図や改善計画は作らないこと"
    ],
    "explanation": "VSMはモノと情報の全体フローから付加価値時間と滞留時間を対比し、将来図に向けて全体最適の改善を進める手法です。",
    "answerIndex": 0
  }
};
