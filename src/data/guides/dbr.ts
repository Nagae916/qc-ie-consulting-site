export default {
  "id": "dbr",
  "title": "ドラム・バッファ・ロープ（DBR）",
  "href": "/guides/engineer/dbr",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 171,
  "summary": "ドラム・バッファ・ロープ（DBR）は、ボトルネックの生産ペース（ドラム）、停止を防ぐ時間的余裕（バッファ）、資材投入の同期信号（ロープ）の3要素で工程を制御するTOCの運用手法です。",
  "unified_group": "生産計画・工程管理（MRP/TOC）",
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
      "Drum-Buffer-Rope"
    ]
  },
  "related": [
    {
      "id": "term-094",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "bottleneck",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "kanban",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-023",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "ドラム（太鼓）：ボトルネック工程の処理スケジュールを工場全体のリズム（基準拍子）として設定する。",
      "バッファ（緩衝）：前工程の揺らぎでボトルネックが材料切れにならないよう、時間バッファをボトルネック直前に置く。",
      "ロープ（綱）：ボトルネックが消費した分だけ先頭工程へ資材を投入し、仕掛在庫の膨張を防ぐ。"
    ],
    "dialogue": {
      "kyu": "ボトルネックが大事なのは分かったけど、他の工程にどうやってペースを合わせてもらうんだキュ？",
      "ai": "そこでDBR（ドラム・バッファ・ロープ）ピヨ！ボトルネックの刻むリズム（ドラム）に合わせ、直前に適度なバッファを置き、先頭工程の投入をロープで縛って流しすぎを防ぐピヨ。"
    },
    "birdEyeTakeaway": "DBRはボトルネックのリズム（ドラム）・欠品防止の余裕（バッファ）・投入制御（ロープ）で仕掛在庫を抑えつつ全体生産を最大化する。",
    "certifications": [
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "ドラム・バッファ・ロープ（DBR）における「ロープ」の役割として、最も適切なものはどれか？",
    "choices": [
      "ボトルネック工程の進捗に同期させて先頭工程の資材投入量を制限し、過剰な仕掛在庫を防ぐこと",
      "すべての工程の作業者を物理的につなぎ、休憩時間を一斉に管理すること",
      "完成品の出荷を遅らせるため、最終検査工程の作業時間を意図的に引き延ばすこと"
    ],
    "explanation": "ロープはボトルネックの消化ペースに合わせて先頭工程への資材投入を制限し、仕掛品の滞留を防ぐ同期の仕組みです。",
    "answerIndex": 0
  }
};
