export default {
  "id": "hiyari-hatto",
  "title": "ヒヤリハット活動",
  "href": "/guides/engineer/hiyari-hatto",
  "category": "csr",
  "domainId": "csr",
  "secondaryDomains": ["production"],
  "registeredOn": "2026-12-07",
  "number": 445,
  "summary": "「あぶないっ！」と冷や汗をかいた体験を個人の胸にしまわず、職場みんなで共有して対策する活動。",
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
      "Near-Miss Reporting"
    ]
  },
  "related": [
    {
      "id": "heinrichs-law",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "kyt",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "ヒヤリハット活動",
    "english": "Near-Miss Reporting",
    "formalDefinition": "作業中に「ヒヤリとした」「ハッとした」ものの事故やケガには至らなかった事例を現場から積極的に収集・共有し、原因を分析して設備や作業手順を改善・水平展開することで重大災害を未然に防ぐ安全活動。",
    "definitionSource": "厚生労働省「職場のあんぜんサイト（ヒヤリハット事例）」・ビジネス・キャリア検定（生産管理）の安全衛生管理に基づく。",
    "plainSummary": "「あぶないっ！」と冷や汗をかいた体験を個人の胸にしまわず、職場みんなで共有して対策する活動。怒られるのが怖くて隠してしまう空気をなくし、「報告してくれてありがとう！」と歓迎する文化が成功の秘訣です。",
    "certifications": [
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "hiyari-hatto-concept",
      "lead": "ヒヤリハット活動"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "ハインリッヒの法則（1:29:300）",
            "href": "/guides/engineer/heinrichs-law"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "KYT（危険予知訓練）と指差呼称",
            "href": "/guides/engineer/kyt"
          },
          {
            "label": "労働安全リスクアセスメント（将来接続予定）"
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
        "perspective": "視点1：「報告したら怒られる・減点される」空気は活動を殺す",
        "cueQuestion": "ヒヤリハットを報告してきた作業者には、『気をつけろ！』って厳しく注意して反省文を書かせれば、二度と起きないよね？",
        "aiAnswer": "それがいちばん危険！報告者を叱責すると、現場は『黙っていたほうが得だ』と隠蔽するようになり、見かけ上の報告ゼロ＝大事故寸前の現場になるんだ。ヒヤリハット報告は『危険を教えてくれた功績』として感謝し、個人ではなく仕組みの弱点に目を向けるのが鉄則だよ。",
        "questionConclusion": "責めると報告がゼロになり危険が潜む",
        "points": [
          "ヒヤリハット活動が機能するかは、「報告しても責められない・むしろ歓迎される」心理的安全性にかかっている。",
          "報告件数の少なさを喜ぶのではなく、小さな異常が自然に上がってくる風通しの良さを重視する。"
        ],
        "questionFigure": {
          "asset": "hiyari-hatto-q1",
          "alt": "ミスを報告したら怒られる…"
        },
        "answerFigure": {
          "asset": "hiyari-hatto-a1",
          "alt": "報告は危険を消すファインプレー！　人を責めず仕組みを直す文化"
        }
      },
      {
        "perspective": "視点2：「集めて貼るだけ」「気をつけるだけ」で終わらせない",
        "cueQuestion": "みんなのヒヤリハットを毎月100枚集めて、休憩室にずらっと掲示して『各自気をつけよう』で完了！完璧でしょ？",
        "aiAnswer": "ノルマ化や貼りっぱなしは形骸化の典型だよ。本当に大事なのは、集めた事例からリスクが高いものを選び、『ミラー設置・段差解消・安全カバー』のように物理的に危険を消す対策を実行し、似た作業がある他ラインへ『水平展開』することなんだ。",
        "questionConclusion": "集めるだけでは危険は消えない",
        "points": [
          "ヒヤリハット活動は「提出ノルマの消化」や「注意喚起だけ」で終わらせず、設備改善や作業標準の見直しへ繋げる。",
          "1つの工程で見つかった危険は、類似工程や他部署へ「水平展開」することで組織全体の安全レベルを引き上げられる。"
        ],
        "questionFigure": {
          "asset": "hiyari-hatto-q2",
          "alt": "ノルマ100枚集めて貼ったよ！"
        },
        "answerFigure": {
          "asset": "hiyari-hatto-a2",
          "alt": "物理対策と水平展開までがセット！　報告→物理対策→水平展開で完結"
        }
      }
    ],
    "quizzes": [
      {
        "question": "ヒヤリハット活動を形骸化させず、現場から生きた危険情報を集めるための運用姿勢として、最も適切なものはどれか。",
        "choices": [
          "報告した作業者を責めずに感謝し、個人の不注意ではなく環境や仕組みの改善点を探る",
          "報告件数が多い作業者ほど安全意識が低いとみなし、人事評価の減点対象とする",
          "重大な事故につながりそうな事例だけを厳選して報告させ、小さな違和感は報告を禁止する"
        ],
        "answerIndex": 0,
        "explanation": "報告者を責めたり減点したりすると隠蔽が起きるため、心理的安全性を保ち、報告を「未然防止への貢献」として仕組み改善に活かすことが不可欠です。"
      },
      {
        "question": "収集したヒヤリハット事例を重大災害の防止へ確実につなげるためのアクションとして、最も効果的なものはどれか。",
        "choices": [
          "危険度の高い事例から設備改善や手順変更を行い、類似工程へも対策を水平展開する",
          "すべての事例の対策欄を「今後十分注意する」で統一し、ファイルに綴じて保管する",
          "報告した本人のみの経験にとどめ、他の作業者や他部署には内容を非公開とする"
        ],
        "answerIndex": 0,
        "explanation": "注意喚起だけでは再発を防げないため、物理的な安全対策や手順改訂を行い、さらに同じリスクがある他工程へ水平展開することが重要です。"
      }
    ],
    "related": {
      "prerequisites": [
        "heinrichs-law"
      ],
      "extensions": [
        "kyt"
      ]
    }
  }
};
