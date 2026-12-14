export default {
  "id": "heinrichs-law",
  "title": "ハインリッヒの法則（1:29:300）",
  "href": "/guides/engineer/heinrichs-law",
  "category": "csr",
  "domainId": "csr",
  "secondaryDomains": ["production"],
  "registeredOn": "2026-12-07",
  "number": 444,
  "summary": "大事故はある日突然ゼロから起きるのではなく、「あぶない！」「ヒヤッとした」という小さなサインが何百回も積み重なった末に起きます。",
  "unified_group": "労働安全衛生・人・働き方",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "risk"
    ],
    "processTags": [
      "plan"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Heinrich's Law"
    ]
  },
  "related": [
    {
      "id": "ohs-management",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "hiyari-hatto",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "kyt",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "ハインリッヒの法則（1:29:300）",
    "english": "Heinrich's Law",
    "formalDefinition": "1件の重大な労働災害の背後には、29件の軽微な災害があり、さらにその背後には300件のケガには至らなかった異常（ヒヤリハット・無傷害事故）が潜んでいるという経験則。",
    "definitionSource": "H. W. ハインリッヒ（1931）『災害防止の科学的アプローチ』・厚生労働省の労働安全衛生推進資料・ビジネス・キャリア検定に基づく。",
    "plainSummary": "大事故はある日突然ゼロから起きるのではなく、「あぶない！」「ヒヤッとした」という小さなサインが何百回も積み重なった末に起きます。氷山の土台にある300のヒヤリハットを潰すことが、大事故を防ぐ一番の近道です。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "heinrichs-law-concept",
      "lead": "ハインリッヒの法則（1:29:300）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "労働安全衛生マネジメント（ISO 45001）",
            "href": "/guides/engineer/ohs-management"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "ヒヤリハット活動",
            "href": "/guides/engineer/hiyari-hatto"
          },
          {
            "label": "KYT（危険予知訓練）と指差呼称",
            "href": "/guides/engineer/kyt"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "安全文化（公正な文化・報告する文化）（将来接続予定）"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「ケガ人が出ていないから問題ない」の落とし穴",
        "cueQuestion": "さっき荷物が崩れかけたけど、誰もケガしなかったしラッキー！事故ゼロ記録も続いてるし、わざわざ報告しなくていいよね？",
        "aiAnswer": "ケガしなかったのは『たまたま運が良かっただけ』だよ！ハインリッヒの法則が教えているのは、重大事故もヒヤリハットも原因は同じということ。300件のヒヤリハットを隠して放置する現場は、いつ1件の重大災害が起きてもおかしくないんだ。",
        "questionConclusion": "放置したヒヤリが次の大事故",
        "points": [
          "重大災害とヒヤリハットの発生メカニズムは共通しており、結果が軽かったのは偶然にすぎない。",
          "無災害記録の維持を目的にヒヤリハットを隠すと、重大事故の予兆を見逃す最悪の体質になる。"
        ],
        "questionFigure": {
          "asset": "heinrichs-law-q1",
          "alt": "ケガなしだからノーカウント！"
        },
        "answerFigure": {
          "asset": "heinrichs-law-a1",
          "alt": "土台の300を潰せば大事故ゼロ！　無傷害の異常こそ宝の警告サイン"
        }
      },
      {
        "perspective": "視点2：「1:29:300」は『300回まで安全』という意味ではない",
        "cueQuestion": "ハインリッヒの法則って、ヒヤリハットが300回溜まるまでは重大事故は起きないって意味だよね？",
        "aiAnswer": "全然違うよ！『1:29:300』は統計的な発生比率であって、順番のカウントダウンじゃないんだ。1回目のヒヤリがそのまま1件の重大災害になることもある。だからこそ『まだ少ないから大丈夫』と思わず、1件目の小さな異常から即座に対策を打つんだよ。",
        "questionConclusion": "1回目で重大事故が起きることもある",
        "points": [
          "1:29:300は過去の災害統計から導かれた比率であり、「299回目までは安全」という猶予ではない。",
          "1件の重大事故を防ぐには、土台にある「不安全行動」と「不安全状態」を日常的に減らし続けることが不可欠。"
        ],
        "questionFigure": {
          "asset": "heinrichs-law-q2",
          "alt": "あと255回は大丈夫だね！"
        },
        "answerFigure": {
          "asset": "heinrichs-law-a2",
          "alt": "順番ではなく比率！1件目から対策　比率の法則であり猶予の回数ではない"
        }
      }
    ],
    "quizzes": [
      {
        "question": "ハインリッヒの法則（1:29:300）が示す安全管理上の最も重要な教訓はどれか。",
        "choices": [
          "重大災害を防ぐには、その背後にある多数の軽微な異常やヒヤリハットの段階で原因を取り除くことが重要である",
          "ケガ人が出ていないヒヤリハットは生産に影響しないため、記録や対策を省略して効率を優先すべきである",
          "ヒヤリハットが300件に達するまでは重大災害が発生しないため、200件を超えた時点で対策を始めればよい"
        ],
        "answerIndex": 0,
        "explanation": "重大災害の背後には多数の軽微災害やヒヤリハットが存在するため、無傷害の段階で危険の芽を摘み取ることが大事故防止の本質です。"
      },
      {
        "question": "ハインリッヒの法則における「300」が指している事象として正しいものはどれか。",
        "choices": [
          "ケガには至らなかったがヒヤッとした異常・無傷害事故（ヒヤリハット）",
          "休業を伴う重大な労働災害の年間発生件数",
          "工場に常駐させるべき安全衛生管理者の必要人数"
        ],
        "answerIndex": 0,
        "explanation": "1が重大災害、29が軽微な災害、300がケガに至らなかった異常（ヒヤリハット・無傷害事故）を表します。"
      }
    ],
    "related": {
      "prerequisites": [
        "ohs-management"
      ],
      "extensions": [
        "hiyari-hatto",
        "kyt"
      ]
    }
  }
};
