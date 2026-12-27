export default {
  "id": "wbs",
  "title": "WBS（作業分解構成図）",
  "href": "/guides/engineer/wbs",
  "category": "production",
  "domainId": "management",
  "secondaryDomains": [
    "production"
  ],
  "registeredOn": "2026-12-27",
  "number": 285,
  "summary": "WBS（作業分解構成図）は、プロジェクトの最終成果物を達成するために必要な作業を、漏れなくダブりなく（MECE）階層構造に分解して一覧化する計画手法です。",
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
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Work Breakdown Structure"
    ]
  },
  "related": [
    {
      "id": "term-006",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "pert-cpm",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "gantt-chart",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "evm",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "「誰が・いつまでに・何を完了させるか」を管理できる最小単位（ワークパッケージ）まで落とし込む。",
      "作業の抜け漏れや担当者の曖昧さを防ぎ、工数見積もり・予算配分・日程計画（PERT/ガントチャート）の土台になる。",
      "単なる作業メモではなく成果物ベースで階層化すると、進捗の完了基準が客観的に判断しやすくなる。"
    ],
    "dialogue": {
      "kyu": "プロジェクトが始まったら、まずスケジュール表（ガントチャート）から書き始めれば早いキュ？",
      "ai": "いきなり日程表を引くと、途中で『あの作業が抜けていた！』と手戻りしやすいピヨ。先にWBSで必要な成果物と作業を漏れなく分解してから日程と担当を割り当てるのが王道ピヨ。"
    },
    "birdEyeTakeaway": "WBSはプロジェクトの作業をMECEに分解し、見積もり・日程計画・進捗管理のすべての土台を作る設計図。",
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
    "question": "プロジェクト管理でWBS（作業分解構成図）を作成する主な目的として、最も適切なものはどれか？",
    "choices": [
      "必要な成果物と作業を漏れなく重複なく階層分解し、見積もりや日程管理の基準を明確にすること",
      "プロジェクト完了後の顧客満足度アンケートを集計し、次期製品の価格を決定すること",
      "チームメンバーの作業手順を一切固定せず、各自の裁量で自由にスコープを拡大すること"
    ],
    "explanation": "WBSはプロジェクトのスコープをMECEに分解し、工数・コスト・スケジュールの管理基盤を整えます。",
    "answerIndex": 0
  }
};
