export default {
  "id": "term-038",
  "title": "トレーサビリティ",
  "category": "quality",
  "summary": "トレーサビリティを、品質保証、原因追跡、説明責任、サプライチェーン管理の観点から整理します。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/engineer/traceability",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "qms",
      "logistics",
      "digital"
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
      "id": "term-036",
      "role": "companion",
      "reason": "拠点や輸送を共有しても、荷物の所在と履歴を追える条件を確認できます。"
    },
    {
      "id": "term-060",
      "role": "companion",
      "reason": "受発注データとロット記録を結べると、企業間でも流れをたどれます。"
    },
    {
      "id": "term-085",
      "role": "companion",
      "reason": "調達の環境基準を満たす根拠を、対象ロットや仕入先までたどれます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "製品にシリアル番号を印字しておけば、トレーサビリティはバッチリキュ？",
      "ai": "番号を付けるだけでは辿れないピヨ。どの原材料・部品ロットを、いつどの設備と条件で加工し、どの顧客へ出荷したかを双方向に紐づけて素早く検索できて初めて機能するピヨ。"
    },
    "birdEyeTakeaway": "トレーサビリティは原材料調達から製造・出荷・市場までの履歴を前後双方向に追跡できる仕組みであり、不具合時の原因究明と回収範囲の極小化を支える。",
    "practicalPoints": [
      "不具合発生時に上流へ遡る『トレースバック』と、影響製品を下流へ特定する『トレースフォワード』の両方を設計する。",
      "ロット切替え点や端数混合・手直し品の扱いが履歴の途切れになりやすいため、現品票とシステム紐づけのルールを徹底する。",
      "定期的に模擬追跡訓練（モックリコール）を行い、目標時間内に影響範囲を特定できるか検証する。"
    ]
  },
  "quiz": {
    "question": "不適合品と同じ原料ロットの出荷先を調べたい場合、何が必要ですか。",
    "choices": [
      "製品名だけの販売集計",
      "倉庫の総在庫だけ",
      "原料、製造、出荷の記録をロットで結べること"
    ],
    "answerIndex": 2,
    "explanation": "ロットを軸に前後の記録がつながると、影響範囲を絞れます。"
  }
};
