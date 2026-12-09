export default {
  "id": "front-loading",
  "title": "フロントローディング",
  "href": "/guides/engineer/front-loading",
  "category": "quality",
  "domainId": "design-qa",
  "registeredOn": "2026-12-09",
  "number": 110,
  "summary": "夏休みの宿題を「最後の3日で徹夜して片づける」のではなく、「最初の1週間で一気に山場を越える」開発のやり方。",
  "unified_group": "品質概念・企画設計（QFD/VE/DR）",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "design"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Front-Loading"
    ]
  },
  "related": [
    {
      "id": "term-003",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "concurrent-engineering",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-073",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-004",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "フロントローディング",
    "english": "Front-Loading",
    "formalDefinition": "製品開発の初期段階（上流工程）に意図的に経営資源・検討工数・シミュレーションを集中的に投入し、試作や量産立上げ段階で発生しがちな不具合や設計変更を事前に洗い出して解決しておく開発アプローチ。",
    "definitionSource": "ビジネス・キャリア検定（生産管理）・技術士（経営工学部門）・藤本隆宏『生産マネジメント入門』等の製品開発論に基づく。",
    "plainSummary": "夏休みの宿題を「最後の3日で徹夜して片づける」のではなく、「最初の1週間で一気に山場を越える」開発のやり方。設計の序盤に知恵とシミュレーションを集中させておけば、後半の試作や量産が驚くほどスムーズになります。",
    "certifications": [
      { "certId": "pe-ie" },
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "front-loading-concept",
      "lead": "フロントローディング"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "設計品質",
            "termId": "term-003"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "コンカレントエンジニアリング",
            "termId": "concurrent-engineering"
          },
          {
            "label": "デザインレビュー",
            "termId": "term-073"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "品質機能展開（QFD）",
            "termId": "term-004"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「初期に時間を使うと発売が遅れる」という錯覚",
        "cueQuestion": "設計の最初でそんなに細かく検証やシミュレーションをしていたら、試作に入るのが遅れて結局発売日も遅れちゃうんじゃない？",
        "aiAnswer": "一見そう見えるけど逆なんだよ！不十分な設計のまま実物の試作や金型を作ると、テストで不具合が出るたびに『図面修正→部品再手配→再試作』を何周も繰り返して大遅延する。デジタル検証やDRで最初に潰しておけば、試作回数が減ってゴールは圧倒的に早くなるんだ。",
        "questionConclusion": "見かけの早発は後半で失速",
        "points": [
          "開発遅延の最大原因は初期検討の時間ではなく、試作・量産段階で発生する設計変更と手戻りループ。",
          "CAEシミュレーションや過去トラブル事例の横展開を上流に前倒しすることで、実物試作の回数と期間を大幅に圧縮できる。"
        ],
        "questionFigure": {
          "asset": "front-loading-q1",
          "alt": "早く試作を作らないと遅れるよ！"
        },
        "answerFigure": {
          "asset": "front-loading-a1",
          "alt": "試作のやり直しゼロで一気にゴール！　上流集中が最短のゴールを作る"
        }
      },
      {
        "perspective": "視点2：フロントローディングを機能させる「3つの武器」",
        "cueQuestion": "じゃあ明日から『最初の設計を頑張ろう！』って掛け声をかければフロントローディングできるの？",
        "aiAnswer": "掛け声だけだと個人の勘頼みになっちゃうよ。成果を出すには①3D-CADやCAEなどのデジタル検証、②過去の不具合をまとめたチェックリスト（過去トラ）、③初期段階からのデザインレビュー（DR）という『仕組み』をセットで前倒しするのが鉄則だよ。",
        "questionConclusion": "精神論だけでは抜け漏れが残る",
        "points": [
          "フロントローディングは精神論ではなく、CAE解析・過去トラ活用・早期DR（FMEA等）の仕組み化によって実現する。",
          "コンカレントエンジニアリングと組み合わせることで、製造・品質面の問題も同時に上流で解消できる。"
        ],
        "questionFigure": {
          "asset": "front-loading-q2",
          "alt": "気合でミスをゼロにしよう！"
        },
        "answerFigure": {
          "asset": "front-loading-a2",
          "alt": "3つの仕組みで上流に網を張る！　前倒しは仕組みとツールで実装する"
        }
      }
    ],
    "quizzes": [
      {
        "question": "製品開発におけるフロントローディングの考え方として、最も適切なものはどれか。",
        "choices": [
          "開発の初期段階に検証工数やシミュレーションを集中的に投入し、後工程での不具合や手戻りを未然に防ぐ",
          "設計段階の検討を最小限に抑え、量産開始後に市場からのクレームを見ながら順次修正する",
          "試作工程の予算をすべて削減し、設計図面だけで最終製品の品質を保証する"
        ],
        "answerIndex": 0,
        "explanation": "フロントローディングは、問題の修正コストが最も低い上流工程に負荷を前倒しして課題を潰し切ることで、試作回数削減と開発期間短縮・品質向上を両立させるアプローチです。"
      },
      {
        "question": "フロントローディングを現場で効果的に機能させるための具体的な取り組みとして、最も適切な組み合わせはどれか。",
        "choices": [
          "3DモデルやCAEによる事前シミュレーション、過去トラブルのチェックリスト化、初期段階でのデザインレビュー",
          "設計者以外の会議参加禁止、試作回数の無制限化、量産後の出荷検査人員の倍増",
          "過去の失敗記録の破棄、設計基準書の廃止、納期最優先の突貫着工"
        ],
        "answerIndex": 0,
        "explanation": "上流で課題を確実に洗い出すには、デジタル検証（CAE）、過去トラのナレッジ活用、部門横断の早期DRといった具体的な仕組みの前倒しが不可欠です。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-003"
      ],
      "extensions": [
        "concurrent-engineering",
        "term-073",
        "term-004"
      ]
    }
  }
};
