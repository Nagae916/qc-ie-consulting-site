export default {
  "id": "term-015",
  "title": "是正処置",
  "category": "quality",
  "summary": "CAPAを、真因分析、再発防止、予防的改善、QMSの実効性の観点から整理します。",
  "domainId": "design-qa",
  "secondaryDomains": ["production"],
  "registeredOn": null,
  "href": "/guides/engineer/capa",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "qms",
      "risk"
    ],
    "processTags": [
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-044",
      "role": "companion",
      "reason": "起きた不適合への再発防止と、まだ起きていない原因への予防を見分けられます。"
    },
    {
      "id": "term-040",
      "role": "companion",
      "reason": "監査で指摘された事実を、原因対策と効果確認へつなげられます。"
    },
    {
      "id": "term-037",
      "role": "companion",
      "reason": "個別の対策を積み重ねるだけで解消しない場合、品質管理のしくみを見直せます。"
    },
    {
      "id": "term-052",
      "role": "companion",
      "reason": "不適合の重点を図で絞ると、原因の対策と効果確認へ進めます。"
    }
  ],
  "quiz": {
    "question": "流出した不適合品の回収に加え、是正処置として必要なのは何ですか。",
    "choices": [
      "発生原因を除き、再発していないか確認する",
      "不適合品の数だけ記録する",
      "正常品の検査をすべて省く"
    ],
    "answerIndex": 0,
    "explanation": "その場の処置だけでなく、再発を防ぐため原因への対策と効果確認が必要です。"
  },
  "platform": {
    "format": "compact",
    "term": "是正処置（CAPA）",
    "english": "Corrective and Preventive Action",
    "plainSummary": "CAPAを、真因分析、再発防止、予防的改善、QMSの実効性の観点から整理します。",
    "formalDefinition": "発生した不適合やトラブルの「根本原因（真因）」を取り除き、二度と同じ問題を起こさないようにする活動が**是正処置（Corrective Action）**。まだ起きていない潜在的な不適合の芽を先手で摘む**予防処置（Preventive Action）**と合わせて **CAPA** と呼ぶ。",
    "definitionComparisons": [
      [
        "3段階の区別",
        "①**修正（応急処置）**＝不良品の選別・交換で目の前の火を消す、②**是正処置**＝真因を潰して再発を止める、③**予防処置**＝類似工程・他機種へ横展開して未然に防ぐ。"
      ]
    ],
    "certifications": [],
    "diagram": {
      "kind": "illustration",
      "asset": "capa",
      "lead": "効果確認（CAPAレビュー）",
      "alt": "①修正（不良を止める）→ ②是正処置（真因を潰す）→ ③予防処置・横展開（類似リスクを防ぐ）。効果確認（CAPAレビュー）"
    },
    "dialogue": [
      {
        "perspective": "視点1：現場・品質保証の目線",
        "cueQuestion": "不良品が出たときにすぐ全数選別して良品と交換したから、これで「是正処置」は完了キュよね？\nお客さんにも迷惑をかけなかったし安心キュ。",
        "aiAnswer": "それは「修正（応急処置）」であって、まだ是正処置じゃないピヨ！\n不良品を交換しても、不良を生んだ工程の仕組みはそのままだから来週また同じ不良が出るピヨ。なぜなぜ分析で真因を突き止めて、仕組み自体を直すのが本物の是正処置ピヨ。",
        "points": [
          "報告書で「選別した」「作業者に注意した」だけで終わっているケースは大半が応急処置止まりです。再発しない仕組み変更（ポカヨケ・標準改訂）まで踏み込みましょう。"
        ]
      },
      {
        "perspective": "視点2：QMS・横展開の目線",
        "cueQuestion": "なるほどキュ！じゃあ対策を打ったら、もうその案件はクローズして次へ行っていいのかキュ？",
        "aiAnswer": "打った対策が「本当に効いているか」を一定期間見届ける効果確認（CAPAレビュー）と、他ラインへの予防処置（横展開）までやってゴールピヨ！\nAラインで起きた真因は、似た設備を使っているBラインにも潜んでいることが多いから、起きる前に先手で潰すのが強い組織ピヨ。",
        "points": [
          "ISO 9001や医療・自動車分野の監査では、「是正処置の有効性確認（本当に再発していないかの客観データ）」が最も厳しく見られます。"
        ]
      }
    ],
    "practice": [
      "顧客クレーム・工程異常の再発防止：応急処置（流出防止）と恒久対策（是正処置）を明確に分け、==真因に基づいた治具・標準・設計変更==を実行する。",
      "類似工程・新機種への予防処置（横展開）：1つの不具合から得た教訓を==FMEAやチェックリストへ還流==し、他ラインでの同種トラブルを未然防止する。",
      "内部監査・CAPAレビュー運用：対策実施から数ヶ月後の不良率推移や==管理図で有効性を検証==し、形骸化を防ぐ。"
    ],
    "quizzes": [
      {
        "question": "製造現場で不良品が見つかった際、「修正（応急処置）」と「是正処置」の違いとして正しいものはどれですか。",
        "choices": [
          "修正は目の前の不良品を選別・交換することであり、是正処置は根本原因を取り除いて再発を防ぐこと",
          "修正は設計図面を書き換えることであり、是正処置は出荷済みの製品を回収して謝罪すること",
          "修正は管理職が行う対応であり、是正処置は現場の作業者だけで行う日常の清掃活動のこと"
        ],
        "answerIndex": 0,
        "explanation": "修正は発生した不適合そのものを除去する応急対応であり、是正処置は不適合の原因を取り除いて再発を防止する恒久対応です。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "なぜなぜ分析",
            "termId": "five-whys"
          },
          {
            "label": "標準化",
            "termId": "term-045"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "是正処置",
            "termId": "term-015"
          },
          {
            "label": "是正処置・予防処置",
            "termId": "term-044"
          },
          {
            "label": "フールプルーフ",
            "termId": "fool-proof"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "FMEA",
            "termId": "term-074"
          },
          {
            "label": "内部監査",
            "termId": "term-040"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "QMS再構築",
            "termId": "term-037"
          },
          {
            "label": "TQM",
            "termId": "term-255"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "five-whys",
        "term-045"
      ],
      "extensions": [
        "term-074",
        "term-040",
        "term-037",
        "term-255"
      ]
    },
    "practiceAnchors": [
      null,
      null,
      "capa-review"
    ]
  }
};
