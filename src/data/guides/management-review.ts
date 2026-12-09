export default {
  "id": "management-review",
  "title": "マネジメントレビュー",
  "href": "/guides/engineer/management-review",
  "category": "quality",
  "domainId": "management",
  "registeredOn": "2026-12-09",
  "number": 262,
  "summary": "品質管理を「現場任せ」にせず、社長や役員が定期的にコックピットの計器を見て判断する、経営トップ直結の点検会議です。",
  "unified_group": "TQM・品質経営・ISO",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "plan"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Management Review"
    ]
  },
  "related": [
    {
      "id": "iso-9001",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "term-040",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "hoshin-kanri",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "マネジメントレビュー",
    "english": "Management Review",
    "formalDefinition": "トップマネジメント（経営層）が、あらかじめ定めた間隔で自社の品質マネジメントシステム（QMS）が適切・妥当・有効に機能し、経営の戦略的方向性と一致しているかを見直し、改善や資源配分を意思決定する会議・プロセス。",
    "definitionSource": "JIS Q 9001（ISO 9001 箇条9.3 マネジメントレビュー）・品質管理検定（QC検定）公式テキストに基づく。",
    "plainSummary": "品質管理を「現場任せ」にせず、社長や役員が定期的にコックピットの計器（顧客満足・不良率・監査結果）を見て「今の仕組みのままで大丈夫か？人や予算をどこに足すべきか？」を判断する、経営トップ直結の点検会議です。",
    "certifications": [
      { "certId": "qc-kentei" },
      { "certId": "iso-9001" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "management-review-concept",
      "lead": "マネジメントレビュー"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "ISO 9001（品質マネジメントシステム）",
            "termId": "iso-9001"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "内部監査",
            "termId": "term-040"
          },
          {
            "label": "方針管理",
            "termId": "hoshin-kanri"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「社長への報告会・シャンシャン会議」になってしまう罠",
        "cueQuestion": "マネジメントレビューって、品質保証部が作った分厚い実績レポートを社長の前で読み上げて、『よく頑張ったね』で終わる報告会でしょ？",
        "aiAnswer": "それは一番よくある形骸化だよ！マネジメントレビューの本質は『報告会』ではなく『経営判断の場』。現場だけでは動かせない予算・人員配置・設備投資・方針変更を、トップ自らがインプットデータを見て決断（アウトプット）して初めて意味があるんだ。",
        "questionConclusion": "報告だけでは何も変わらない",
        "points": [
          "マネジメントレビューは単なる業績報告会ではなく、トップマネジメントが改善方針や資源（人・モノ・カネ）の配分を決める意思決定プロセス。",
          "「何をインプットし、どんな決定（アウトプット）を下したか」を記録し、次回のレビューで実行状況を必ず追跡する。"
        ],
        "questionFigure": {
          "asset": "management-review-q1",
          "alt": "報告を聞いてハンコを押せば完了！"
        },
        "answerFigure": {
          "asset": "management-review-a1",
          "alt": "データを見て資源配分と方針を決断！　トップの意思決定がアウトプット"
        }
      },
      {
        "perspective": "視点2：年1回の「ISOイベント」ではなく既存の経営会議と統合する",
        "cueQuestion": "普段の経営会議とは別に、ISO審査の直前だけ年1回マネジメントレビューを開けば規格どおりでバッチリだよね？",
        "aiAnswer": "年に1回しかも審査直前だと、重大なクレーム傾向や市場変化への対応が半年以上遅れてしまうよ！ISO 9001は『専用の会議名』を強制していないから、普段の月次・四半期の経営会議や方針管理レビューの議題に組み込んで、タイムリーに回すのが王道なんだ。",
        "questionConclusion": "審査前1回では手遅れになる",
        "points": [
          "ISO 9001はマネジメントレビューを独立した別会議にすることを要求しておらず、既存の経営会議や方針管理会議へ統合する運用が効果的。",
          "四半期や半期など事業のスピードに合った頻度で回すことで、品質課題や外部環境変化へ迅速に手を打てる。"
        ],
        "questionFigure": {
          "asset": "management-review-q2",
          "alt": "審査の直前に1回やればOK！"
        },
        "answerFigure": {
          "asset": "management-review-a2",
          "alt": "既存の経営会議に組み込んで機動運用！　経営会議との一体化で生きた仕組みに"
        }
      }
    ],
    "quizzes": [
      {
        "question": "ISO 9001におけるマネジメントレビューの本来の目的とアウトプットとして、最も適切なものはどれか。",
        "choices": [
          "経営層が顧客満足や監査結果などのデータをもとにQMSの有効性を評価し、改善方針や必要な資源配分を意思決定すること",
          "品質保証部の担当者が現場の作業手順書を細かい誤字脱字まで修正すること",
          "外部審査機関の審査員を社内会議に招き、翌年の売上目標を代わりに決めてもらうこと"
        ],
        "answerIndex": 0,
        "explanation": "マネジメントレビューの核はトップマネジメントによる意思決定です。改善の機会、QMSの変更必要性、資源の必要性という3つのアウトプットを明確にします。"
      },
      {
        "question": "マネジメントレビューの形骸化を防ぎ、経営に活かすための実践的な運用方法はどれか。",
        "choices": [
          "審査直前の形式的な年1回開催を避け、既存の経営会議や方針管理レビューの議題へ組み込んでタイムリーに判断する",
          "経営層は多忙なため出席せず、品質保証部の担当者だけで議事録を作成して保管する",
          "悪い数値やクレーム件数は経営層を心配させないよう報告書から除外する"
        ],
        "answerIndex": 0,
        "explanation": "トップ自身が現実の課題データに向き合い、普段の経営会議・方針管理と一体で資源配分や優先順位を決めることで、形骸化を防げます。"
      }
    ],
    "related": {
      "prerequisites": [
        "iso-9001"
      ],
      "extensions": [
        "term-040",
        "hoshin-kanri"
      ]
    }
  }
};
