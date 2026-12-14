export default {
  "id": "concurrent-engineering",
  "title": "コンカレントエンジニアリング",
  "href": "/guides/engineer/concurrent-engineering",
  "category": "quality",
  "domainId": "design-qa",
  "registeredOn": "2026-12-09",
  "number": 109,
  "summary": "設計が終わってから工場へ「はい、これ作って！」とバトンを投げるリレー型をやめ、最初から設計・工場・購買が横並びで一緒に走る開発スタイル。",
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
      "Concurrent Engineering"
    ]
  },
  "related": [
    {
      "id": "term-073",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "term-072",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "front-loading",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-023",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "コンカレントエンジニアリング",
    "english": "Concurrent Engineering",
    "formalDefinition": "製品企画・設計・生産技術・製造・購買・品質保証などの関連部門が、前工程の完了を待たずに初期段階から情報共有しながら業務を同時並行で進め、開発リードタイム短縮と手戻り防止を実現する開発手法。",
    "definitionSource": "JIS Z 8141（生産管理用語）・ビジネス・キャリア検定（生産管理プランニング）・技術士（経営工学部門）の製品開発管理に基づく。",
    "plainSummary": "設計が終わってから工場へ「はい、これ作って！」とバトンを投げるリレー型をやめ、最初から設計・工場・購買が横並びで一緒に走る開発スタイル。あとから「作れない！」「部品が高すぎる！」とやり直すムダを劇的に減らせます。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "pe-ie" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "concurrent-engineering-concept",
      "lead": "コンカレントエンジニアリング"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "デザインレビュー",
            "termId": "term-073"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "DFM/DFA",
            "termId": "term-072"
          },
          {
            "label": "フロントローディング",
            "termId": "front-loading"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "リードタイム短縮",
            "termId": "term-023"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「同時並行＝ただ急いで作業を重ねるだけ」の誤解",
        "cueQuestion": "コンカレントエンジニアリングって、設計図が固まる前に工場も購買もフライングで作り始めて、とにかく気合で納期を縮めるやり方でしょ？",
        "aiAnswer": "それは危険な見切り発車だよ！コンカレントの本質は、設計の初期段階から生産技術や購買が『作りやすさ』『調達性』の意見を出し合い、情報を同期させながら並行設計すること。だから後工程の大きな手戻りが消えて結果的に速くなるんだ。",
        "questionConclusion": "見切り発車はやり直し地獄",
        "points": [
          "コンカレントエンジニアリングは単なるフライング着手ではなく、部門横断の情報共有と合意形成を前提とした並行開発。",
          "設計段階で製造性・調達性・検査性を織り込むことで、量産直前の設計変更や金型修正といった高額な手戻りを防ぐ。"
        ],
        "questionFigure": {
          "asset": "concurrent-engineering-q1",
          "alt": "待ってないで先に走っちゃえ！"
        },
        "answerFigure": {
          "asset": "concurrent-engineering-a1",
          "alt": "上流で意見を擦り合わせて並走！　同時並行の鍵は早期の情報共有"
        }
      },
      {
        "perspective": "視点2：開発期間が縮むだけでなく「コストと品質」も同時に良くなる理由",
        "cueQuestion": "同時並行で進めると会議や調整が増えて、かえって開発コストが高くなったり品質が落ちたりしないの？",
        "aiAnswer": "製品コストの約7〜8割は設計段階で決まると言われているんだ。設計が固まった後で直すほど修正費は10倍・100倍に膨らむから、初期に少し調整工数をかけても、トータルの開発費も不良リスクもむしろ大きく下がるんだよ。",
        "questionConclusion": "速さだけの追求はトレードオフ",
        "points": [
          "開発の後工程になるほど設計変更のコストは指数関数的に増大するため、初期の部門横断レビューは結果的に総コストを下げる。",
          "開発期間短縮（D）・製造原価低減（C）・初期品質確保（Q）を同時に底上げできるのが同時並行開発の強み。"
        ],
        "questionFigure": {
          "asset": "concurrent-engineering-q2",
          "alt": "速くすると品質やコストが犠牲に…"
        },
        "answerFigure": {
          "asset": "concurrent-engineering-a2",
          "alt": "上流で直すほど修正コストは最小！　早期修正がQCDを同時に引き上げる"
        }
      }
    ],
    "quizzes": [
      {
        "question": "コンカレントエンジニアリングの目的と進め方として、最も適切な説明はどれか。",
        "choices": [
          "設計の初期段階から生産技術・購買・品質保証などが連携して業務を並行実施し、開発期間短縮と手戻り防止を図る",
          "設計部門がすべての図面を完全に確定させてから、初めて製造部門や購買部門へ情報を引き渡す",
          "部門間の会議やレビューを一切廃止し、各部門が独自の判断で先行発注と試作を進める"
        ],
        "answerIndex": 0,
        "explanation": "コンカレントエンジニアリングは、部門横断チームが早期から情報共有しながら並行開発することで、後工程での設計変更や手戻りを防ぎつつ開発リードタイムを短縮する手法です。"
      },
      {
        "question": "コンカレントエンジニアリングを導入することで、開発期間だけでなく総コストの低減にもつながる主な理由はどれか。",
        "choices": [
          "製造や調達の課題を設計の初期段階で潰せるため、量産直前の高額な金型修正や設計変更を防げるから",
          "すべての検査工程とデザインレビューを省略して、試作回数を強制的にゼロにするから",
          "設計部門の人員をすべて購買部門へ異動させ、人件費を半分に削減できるから"
        ],
        "answerIndex": 0,
        "explanation": "問題の発見が遅れるほど修正コストは急増します。上流の設計段階で製造性や調達性を織り込むことで、後工程の大きな手戻り費用を防げます。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-073"
      ],
      "extensions": [
        "term-072",
        "front-loading",
        "term-023"
      ]
    }
  }
};
