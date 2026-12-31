export default {
  "id": "term-046",
  "title": "変更管理",
  "category": "quality",
  "summary": "変更管理を、設計変更、工程変更、サプライヤー変更、品質リスク管理の観点から整理します。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/engineer/change-management",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [
      "production"
    ],
    "themeTags": [
      "qms",
      "risk"
    ],
    "processTags": [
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
      "id": "term-009",
      "role": "companion",
      "reason": "部材や使い方を変えたとき、故障の起こり方が変わらないか確かめられます。"
    },
    {
      "id": "term-014",
      "role": "companion",
      "reason": "点検結果が変わったとき、部品の切替時期などの記録と照合できます。"
    },
    {
      "id": "term-045",
      "role": "companion",
      "reason": "変更の承認から現場の標準手順の差し替えまでを一続きで考えられます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "現場の工夫で作業手順をちょっと良くしただけなら、わざわざ申請しなくてもいいキュ？",
      "ai": "善意の小さな変更こそ、想定外の品質トラブルを引き起こす原因になりやすいピヨ。材料・設備・人・方法（4M）の変化を事前に評価・承認・記録し、顧客連絡まで管理するのが変更管理ピヨ。"
    },
    "birdEyeTakeaway": "変更管理は設計・材料・工程・設備・作業者（4M）の変更による波及影響を事前に評価・検証・承認し、意図しない品質劣化や流出を未然に防ぐ統制プロセス。",
    "practicalPoints": [
      "設計変更だけでなく、仕入先変更・設備移設・代替材使用・新人配置など4M変更の申請対象を明文化する。",
      "変更実施前に影響範囲の評価・試作確認・初品検査（FAI）を行い、必要に応じて顧客への事前申請・承認を得る。",
      "変更品の切替えロット（初号機・切替え日）をトレーサビリティ記録と紐づけ、初期流動管理で異常を監視する。"
    ]
  },
  "quiz": {
    "question": "材料を替える前に行う変更管理はどれですか。",
    "choices": [
      "新材料を先に無断で投入する",
      "影響を評価し、承認・適用時期・経過の確認を決める",
      "旧版の履歴を消す"
    ],
    "answerIndex": 1,
    "explanation": "変更の影響と切替点を決めておくと、品質や追跡の混乱を抑えられます。"
  }
};
