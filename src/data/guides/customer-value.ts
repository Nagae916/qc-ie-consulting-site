export default {
  "id": "customer-value",
  "title": "顧客価値（価値＝便益−コスト）",
  "href": "/guides/engineer/customer-value",
  "category": "quality",
  "domainId": "customer-service",
  "registeredOn": "2026-12-07",
  "number": 322,
  "summary": "お客さんが「買ってよかった！」と感じるのは、モノの良さ（便益）が、払ったお金や手間（コスト）をしっかり上回ったとき。",
  "unified_group": "顧客価値・要求品質・UX企画",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "service"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Customer Value"
    ]
  },
  "related": [
    {
      "id": "customer-satisfaction",
      "role": "prerequisite",
      "reason": "前提"
    }
  ],
  "platform": {
    "term": "顧客価値（価値＝便益−コスト）",
    "english": "Customer Value",
    "formalDefinition": "顧客が製品やサービスから得られる総合的な「便益（機能的価値・情緒的価値など）」から、それを手に入れて使いこなすために払う総合的な「コスト（購入価格だけでなく、時間・労力・心理的負担を含む）」を差し引いた正味の価値。",
    "definitionSource": "フィリップ・コトラー（マーケティング・マネジメント）・中小企業診断士（企業経営理論）における顧客提供価値の定義に基づく。",
    "plainSummary": "お客さんが「買ってよかった！」と感じるのは、モノの良さ（便益）が、払ったお金や手間（コスト）をしっかり上回ったとき。値段を下げるだけでなく、「手間や不安を減らす」ことでも価値はグッと上がります。",
    "certifications": [
      { "certId": "qc-kentei" },
      { "certId": "sme-consultant" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "customer-value-concept",
      "lead": "顧客価値（価値＝便益−コスト）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "顧客満足（CS）",
            "href": "/guides/engineer/customer-satisfaction"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "価値の定義（V=F/C）（将来接続予定）"
          },
          {
            "label": "製造業のサービス化（サービタイゼーション）（将来接続予定）"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "LTV（顧客生涯価値）（将来接続予定）"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「安くする（値下げ）」しかコストを下げる手がないのか？",
        "cueQuestion": "お客さんのコストを減らして顧客価値を上げるには、結局どんどん値下げするしかないんだよね？",
        "aiAnswer": "お客さんが払っているコストはお金だけじゃないんだよ！『選ぶ時間』『初期設定の面倒さ』『壊れたらどうしようという不安』も立派なコストなんだ。価格を下げなくても、即日配送や簡単セットアップ、手厚い保証で『時間・労力・心理コスト』を減らせば、利益を守りながら顧客価値を大きく高められるよ。",
        "questionConclusion": "値下げ競争は利益を削るだけ",
        "points": [
          "顧客にとっての総コストは「金銭（価格）」だけでなく、「時間・労力・心理的負担」の4要素から構成される。",
          "安易な値下げに頼らず、手続きの簡略化やサポート充実で非金銭コストを下げることで、収益性と顧客価値を両立できる。"
        ],
        "questionFigure": {
          "asset": "customer-value-q1",
          "alt": "コスト＝値段を下げるしかない！"
        },
        "answerFigure": {
          "asset": "customer-value-a1",
          "alt": "手間と不安を減らせば価値UP！　価格以外の3つのコストを削る"
        }
      },
      {
        "perspective": "視点2：「高機能にすればするほど価値が上がる」の罠",
        "cueQuestion": "じゃあ便益を最大にするために、最新機能を20個くらい全部盛り込んだ超高機能モデルを作れば最強だよね！",
        "aiAnswer": "作り手が良かれと思って機能を詰め込みすぎると、お客さんにとっては『操作が難しくて覚えられない（労力コスト増）』『値段が高い（金銭コスト増）』になって、かえって顧客価値が下がることがあるんだ。顧客が本当に求める便益に絞り込む視点が大切だよ。",
        "questionConclusion": "使わない機能は学習コストを増やす",
        "points": [
          "便益は「企業が自慢したい機能」ではなく「顧客が実感できるベネフィット（機能的・情緒的価値）」で測る。",
          "機能追加が価格上昇や操作の複雑化（労力・心理コスト増）を招く場合、トータルの顧客価値は低下する。"
        ],
        "questionFigure": {
          "asset": "customer-value-q2",
          "alt": "機能が多いほど価値が高いはず！"
        },
        "answerFigure": {
          "asset": "customer-value-a2",
          "alt": "顧客視点の便益−コストで最適化！　過剰機能はコスト増で価値を下げる"
        }
      }
    ],
    "quizzes": [
      {
        "question": "顧客価値（総便益 − 総コスト）における「総コスト」に含まれる要素の組み合わせとして、最も適切なものはどれか。",
        "choices": [
          "購入価格に加えて、購入・利用にかかる時間、労力、心理的負担",
          "製品の購入価格と消費税の合計金額のみ",
          "メーカー側が製品を開発・製造するために投じた材料費と人件費のみ"
        ],
        "answerIndex": 0,
        "explanation": "顧客価値のコストは顧客視点で捉えるため、支払う金銭（価格）だけでなく、選ぶ・待つ・設定する・不安に感じるといった非金銭コストもすべて含まれます。"
      },
      {
        "question": "販売価格を維持したまま（値下げせずに）顧客価値を高める施策として、最も適切なものはどれか。",
        "choices": [
          "初期設定を自動化し、故障時の交換サポートを手厚くして顧客の労力と心理的負担を減らす",
          "顧客がほとんど使わない専門機能を大量に追加し、説明書を500ページに増やす",
          "配送リードタイムを従来の3倍に延ばし、倉庫の保管コストを削減する"
        ],
        "answerIndex": 0,
        "explanation": "価格を下げなくても、設定の手間（労力コスト）や故障への不安（心理コスト）を削減すれば総コストが下がり、顧客価値（便益−コスト）は向上します。"
      }
    ],
    "related": {
      "prerequisites": [
        "customer-satisfaction"
      ],
      "extensions": []
    }
  }
};
