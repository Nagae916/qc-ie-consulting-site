export default {
  "id": "customer-satisfaction",
  "featuredOnMap": true,
  "title": "顧客満足（CS）",
  "href": "/guides/engineer/customer-satisfaction",
  "category": "quality",
  "domainId": "customer-service",
  "registeredOn": "2026-12-07",
  "number": 321,
  "summary": "「思っていたより良かった！」なら大満足、「期待していたほどじゃなかった…」ならガッカリ。",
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
      "Customer Satisfaction"
    ]
  },
  "related": [
    {
      "id": "term-001",
      "role": "prerequisite",
      "reason": "前提"
    }
  ],
  "platform": {
    "term": "顧客満足（CS）",
    "english": "Customer Satisfaction",
    "formalDefinition": "製品やサービスを利用する前に顧客が抱いていた「事前期待」と、実際に利用して知覚した「実績（知覚品質）」との差によって決まる満足の度合い。実績が期待を上回れば満足、下回れば不満が生じる。",
    "definitionSource": "JIS Q 9000（品質マネジメントシステム—基本及び用語）・オリバー（Oliver）の期待不一致モデル・中小企業診断士（企業経営理論）に基づく。",
    "plainSummary": "「思っていたより良かった！」なら大満足、「期待していたほどじゃなかった…」ならガッカリ。モノの絶対的な性能だけでなく、お客さんの『事前の期待』と『実際の体験』のギャップで決まります。",
    "certifications": [
      { "certId": "qc-kentei" },
      { "certId": "sme-consultant" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "customer-satisfaction-concept",
      "lead": "顧客満足（CS）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "顧客要求",
            "href": "/guides/qc/how-to-set-quality-standards#顧客要求"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "NPS（ネット・プロモーター・スコア）（将来接続予定）"
          },
          {
            "label": "サービス品質（SERVQUAL・5次元）（将来接続予定）"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "顧客ロイヤルティ（推奨・継続利用）（将来接続予定）"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「広告で盛って期待を煽る」ほどCSは下がる",
        "cueQuestion": "まずは売らなきゃいけないから、広告で『業界最強・何でもできる！』って思いっきり期待を盛り上げて売ろうよ！",
        "aiAnswer": "それだと一時的に売れても、実物を使った瞬間に『話が違う！』と期待を大きく下回り、CSが急落して悪い口コミが広がるよ。CSを高めるには、実績を磨くことと同時に、広告や営業で『できること・できないこと』を誠実に伝えて事前期待を適正化することが不可欠なんだ。",
        "questionConclusion": "過剰な期待は不満を量産する",
        "points": [
          "CSは絶対評価ではなく「実績（知覚品質） − 事前期待」の相対的なギャップで決まる。",
          "誇大広告や営業のオーバートークで事前期待を上げすぎると、製品自体が優秀でも不満・解約を招く。"
        ],
        "questionFigure": {
          "asset": "customer-satisfaction-q1",
          "alt": "期待MAXでどんどん売ろう！"
        },
        "answerFigure": {
          "asset": "customer-satisfaction-a1",
          "alt": "期待マネジメントもCSの一部！　実績向上と期待の適正化が両輪"
        }
      },
      {
        "perspective": "視点2：「クレームがない＝満足している」という錯覚",
        "cueQuestion": "今月はクレームが0件だったよ！お客さんはみんなうちのサービスに大満足ってことだよね？",
        "aiAnswer": "実は不満を感じたお客さんの多くは、わざわざ文句を言わずに『黙って二度と買わない（サイレント離反）』を選ぶんだ。クレーム件数だけで安心せず、アンケートや行動データ、利用後の接点から『声にならない不満』を能動的に拾いにいく仕組みが必要だよ。",
        "questionConclusion": "不満客の大半は黙って去る",
        "points": [
          "不満を抱いた顧客の多くはクレームを言わずに他社へ流出するため、クレーム件数ゼロ＝高CSではない。",
          "顧客満足アンケートやリピート率、推奨意向など、複数の指標で継続的にCSを測定・改善することが重要。"
        ],
        "questionFigure": {
          "asset": "customer-satisfaction-q2",
          "alt": "クレームゼロだから満足度100%！"
        },
        "answerFigure": {
          "asset": "customer-satisfaction-a2",
          "alt": "水面下の無言離反を可視化！　クレームゼロは満足の証明ではない"
        }
      }
    ],
    "quizzes": [
      {
        "question": "顧客満足（CS）が決まるメカニズムの説明として、最も適切なものはどれか。",
        "choices": [
          "利用前の事前期待と、実際に体験した実績（知覚品質）とのギャップによって決まる",
          "製品の製造原価が高いほど、顧客の期待内容にかかわらず自動的に高くなる",
          "企業の社内検査で不良率がゼロであれば、すべての顧客が必ず満足する"
        ],
        "answerIndex": 0,
        "explanation": "顧客満足（CS）は、顧客が事前に抱いていた期待水準と、実際に体験して知覚した品質・成果との比較（期待不一致モデル）によって決まります。"
      },
      {
        "question": "「先月のクレーム件数がゼロだった」という事実に対する品質・サービス管理上の捉え方として、最も適切なものはどれか。",
        "choices": [
          "不満があっても声を上げずに離反する顧客がいる可能性を考え、別途CS調査や行動確認を行う",
          "顧客全員が完全に満足している証拠なので、今後の品質改善やアンケート調査をすべて停止する",
          "期待水準が低すぎる証拠なので、広告表現を誇張して顧客の事前期待を大幅に引き上げる"
        ],
        "answerIndex": 0,
        "explanation": "不満を持つ顧客の多くはクレームを申し立てずに静かに離反するため、クレーム件数だけでなく能動的なCS調査や継続率の確認が必要です。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-001"
      ],
      "extensions": []
    }
  }
};
