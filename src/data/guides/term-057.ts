export default {
  "id": "term-057",
  "title": "ERP",
  "category": "data",
  "summary": "ERPを、全社情報統合、業務標準化、内部統制、SCM/DX基盤の観点から整理します。",
  "domainId": "data",
  "registeredOn": null,
  "href": "/guides/engineer/erp",
  "index": {
    "field": "data",
    "theme": "systems",
    "secondary": [
      "production"
    ],
    "themeTags": [
      "digital",
      "planning",
      "economics"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "統合基幹業務システム",
      "Enterprise Resource Planning",
      "ERP"
    ]
  },
  "related": [
    {
      "id": "term-006",
      "role": "companion",
      "reason": "受注や在庫のデータを共有すれば、生産計画と他部門の数字を照合できます。"
    },
    {
      "id": "term-018",
      "role": "companion",
      "reason": "共通の品目・版・員数を基幹データに持つ理由が分かります。"
    },
    {
      "id": "term-019",
      "role": "companion",
      "reason": "部品の手配計算に使う在庫・受発注・品目データがどこから来るか整理できます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "各部署が使いやすい専用ソフトをバラバラに入れておけば、ERPは不要じゃないキュ？",
      "ai": "部署ごとにシステムが分断されると、二重入力や数字の食い違いが起きて経営判断が遅れるピヨ。会計・販売・購買・在庫・生産・人事の基幹データを統合データベースで一元管理するのがERPピヨ。"
    },
    "birdEyeTakeaway": "ERP（統合基幹業務システム）は企業のヒト・モノ・カネの基幹業務を単一データベースで統合し、部門間の転記ロスをなくしてリアルタイムな経営可視化を実現する中核基盤。",
    "practicalPoints": [
      "自社特有の商慣行に合わせて過剰なカスタマイズを行うと保守費と更新負荷が膨らむため、業務側を標準プロセスへ寄せる（Fit to Standard）方針を基本とする。",
      "品目コード・取引先コード・BOMなどのマスタ整備とデータ入力責任を曖昧にしたまま導入すると、統合しても正しい数字が出ない。",
      "倉庫現場（WMS）や製造現場（MES）との役割分界と連携タイミングを設計し、基幹計画と現場実績を滑らかにつなぐ。"
    ]
  },
  "quiz": {
    "question": "ERPで解消したい典型的な問題は？",
    "choices": [
      "部門ごとに違う品目や取引データで計画と会計が合わない",
      "時計の表示が読みにくい",
      "装置の部品が物理的に摩耗する"
    ],
    "answerIndex": 0,
    "explanation": "主要業務を共通データで結び、部門間の数字や手直しを減らします。"
  }
};
