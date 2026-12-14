export default {
  "id": "pdca-vs-sdca",
  "title": "PDCAサイクルとSDCAサイクル",
  "href": "/guides/engineer/pdca-vs-sdca",
  "category": "quality",
  "domainId": "management",
  "secondaryDomains": ["design-qa"],
  "registeredOn": "2026-12-07",
  "number": 259,
  "summary": "PDCAは「坂道を上ってレベルアップする動き」、SDCAは「せっかく上った坂から転げ落ちないように歯止めをかける動き」。",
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
      "PDCA vs SDCA Cycle"
    ]
  },
  "related": [
    {
      "id": "daily-management",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "term-045",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "ooda-loop",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "PDCAサイクルとSDCAサイクル",
    "english": "PDCA vs SDCA Cycle",
    "formalDefinition": "現在の水準をさらに引き上げる「改善」のサイクルであるPDCA（Plan-Do-Check-Act）と、標準を守って現在の水準を安定させる「維持」のサイクルであるSDCA（Standardize-Do-Check-Act）の2つを交互に回して継続的改善を進める管理フレームワーク。",
    "definitionSource": "品質管理検定（QC検定）公式テキスト・ビジネス・キャリア検定（生産管理）の日常管理・維持改善サイクルに基づく。",
    "plainSummary": "PDCAは「坂道を上ってレベルアップする動き」、SDCAは「せっかく上った坂から転げ落ちないように歯止めをかける動き」。この2つを交互に回すからこそ、現場のレベルが着実に積み上がります。",
    "certifications": [
      { "certId": "qc-kentei" },
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "pdca-vs-sdca-concept",
      "lead": "PDCAサイクルとSDCAサイクル"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "日常管理（SDCAとPDCA）",
            "href": "/guides/qc/daily-management"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "標準化",
            "href": "/guides/engineer/standardization"
          },
          {
            "label": "OODAループ",
            "href": "/guides/engineer/ooda-loop"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「とにかくPDCAだけ回せば成長する」の落とし穴",
        "cueQuestion": "改善が大事なんだから、SDCAなんて地味なことは省いて、毎日どんどんPDCAだけ回せば工場は強くなるよね？",
        "aiAnswer": "せっかくPDCAで良いやり方を見つけても、標準化（S）してSDCAで定着させないと、担当者が変わったり忙しくなったりした瞬間に元のやり方へ逆戻りしちゃうんだ。まずSDCAで土台を安定させ、そこからPDCAで一段上げ、またSDCAで固めるのが王道だよ。",
        "questionConclusion": "歯止めがないと元の木阿弥",
        "points": [
          "SDCAで「今の標準どおりに安定してできる状態」を維持し、PDCAで「標準そのものを一段引き上げる」改善を行う。",
          "PDCAの成果を標準書へ落とし込んでSDCAへ引き継がないと、改善効果はすぐに風化して元に戻る。"
        ],
        "questionFigure": {
          "asset": "pdca-vs-sdca-q1",
          "alt": "PDCAをガンガン回そう！"
        },
        "answerFigure": {
          "asset": "pdca-vs-sdca-a1",
          "alt": "SDCAの歯止めで成果を定着！　維持（SDCA）と改善（PDCA）の両輪"
        }
      },
      {
        "perspective": "視点2：「PとDだけ」で止まる形骸化PDCAに注意",
        "cueQuestion": "うちは毎年立派な計画（P）を立てて実行（D）してるよ！ちゃんとPDCAが回ってるよね？",
        "aiAnswer": "それだと『P-D-P-D』のやりっ放しだよ！サイクルの要は、目標との差をデータで測る『C（確認）』と、原因を潰して標準を書き換える『A（処置）』にある。CとAが回って初めて、次のPやSが賢くなるんだ。",
        "questionConclusion": "PとDだけではやりっ放し",
        "points": [
          "PDCA・SDCAともに「C（データによる確認）」と「A（再発防止・標準改訂）」を省くと形骸化する。",
          "異常が起きたら応急処置で終わらせず、Aで標準（S）を見直すことで再発を防ぐ。"
        ],
        "questionFigure": {
          "asset": "pdca-vs-sdca-q2",
          "alt": "計画して実行したから完璧！"
        },
        "answerFigure": {
          "asset": "pdca-vs-sdca-a2",
          "alt": "CとAを回して初めて進化する！　差を測るCと歯止めのAが核心"
        }
      }
    ],
    "quizzes": [
      {
        "question": "SDCAサイクルとPDCAサイクルの役割の違いとして、最も適切なものはどれか。",
        "choices": [
          "SDCAは標準を守って現状水準を維持するサイクル、PDCAは現状水準を引き上げる改善のサイクル",
          "SDCAは経営陣だけが使う中長期計画のサイクル、PDCAは現場作業者だけが使う清掃のサイクル",
          "SDCAは新規事業を立ち上げるサイクル、PDCAは既存製品を廃止するためのサイクル"
        ],
        "answerIndex": 0,
        "explanation": "SDCA（Standardize-Do-Check-Act）は標準の維持と安定化、PDCA（Plan-Do-Check-Act）は目標に向けた改善とレベルアップを担います。"
      },
      {
        "question": "PDCAサイクルで得られた改善成果を、一時的な成功で終わらせず現場に定着させるために不可欠なアクションはどれか。",
        "choices": [
          "改善後の新しい手順を標準化し、SDCAサイクルへ組み込んで維持管理する",
          "改善を担当したメンバーを固定し、他の作業者には手順を非公開のままにする",
          "結果の確認（C）を省略し、すぐに次の新しい計画（P）へ切り替える"
        ],
        "answerIndex": 0,
        "explanation": "PDCAで得た成果は作業標準書やルールへ反映（標準化）し、SDCAサイクルで日常的に維持することで初めて後戻りを防げます。"
      }
    ],
    "related": {
      "prerequisites": [
        "daily-management"
      ],
      "extensions": [
        "term-045",
        "ooda-loop"
      ]
    }
  }
};
