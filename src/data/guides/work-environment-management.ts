export default {
  "id": "work-environment-management",
  "title": "作業環境管理（温熱・照明・騒音・化学物質）",
  "href": "/guides/engineer/work-environment-management",
  "category": "csr",
  "domainId": "csr",
  "secondaryDomains": ["production"],
  "registeredOn": "2026-12-09",
  "number": 452,
  "summary": "暑すぎる工場、暗すぎる検査台、耳が痛くなる騒音、有機溶剤のニオイなど、「働く場所の空気や光や音そのもの」を測ってきれいに整えること。",
  "unified_group": "環境管理・脱炭素・循環型経済",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "risk",
      "sustainability"
    ],
    "processTags": [
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Work Environment Management"
    ]
  },
  "related": [
    {
      "id": "industrial-safety-health-act",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "ergonomics",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "作業環境管理（温熱・照明・騒音・化学物質）",
    "english": "Work Environment Management",
    "formalDefinition": "職場に存在する温熱（暑さ・寒さ・湿度）、照明（照度・グレア）、騒音・振動、粉じん・有害化学物質などの有害要因を測定・評価し、発生源対策や換気・遮音などによって作業環境そのものを安全で快適な状態へ整備・維持する労働衛生管理活動。",
    "definitionSource": "労働安全衛生法・厚生労働省『作業環境測定基準』・ビジネス・キャリア検定（生産管理オペレーション）に基づく。",
    "plainSummary": "暑すぎる工場、暗すぎる検査台、耳が痛くなる騒音、有機溶剤のニオイなど、「働く場所の空気や光や音そのもの」を測ってきれいに整えること。マスクや耳栓で我慢させる前に、まず環境側を改善するのが労働衛生の大原則です。",
    "certifications": [
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "work-environment-management-concept",
      "lead": "作業環境管理（温熱・照明・騒音・化学物質）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "労働安全衛生法（安衛法）",
            "termId": "industrial-safety-health-act"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "人間工学（エルゴノミクス）",
            "termId": "ergonomics"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「耳栓とマスクを配ったから対策完了」という順序の逆転",
        "cueQuestion": "工場がうるさくて粉じんもすごいけど、全員に耳栓と防じんマスクを配って『必ず付けてね！』って言っておけば、作業環境管理はバッチリだよね？",
        "aiAnswer": "耳栓やマスクの着用は『作業管理』の最後の砦であって、環境が良くなったわけじゃないんだよ！労働衛生の優先順位は、①有害物質を無害なものに変える（発生源対策）→②設備を密閉・局所排気・防音カバーで囲う（作業環境管理）→③それでも残るリスクを保護具や時間制限で守る（作業管理）の順番が鉄則なんだ。",
        "questionConclusion": "保護具頼みは最終手段である",
        "points": [
          "労働衛生管理は「作業環境管理（環境を整える）」「作業管理（手順・保護具・時間）」「健康管理（健診・事後措置）」の3管理で構成される。",
          "保護具（マスク・耳栓）の着用は付け忘れや負担が伴うため最終手段とし、有害要因の代替・密閉・局所排気・遮音といった作業環境管理を最優先に行う。"
        ],
        "questionFigure": {
          "asset": "work-environment-management-q1",
          "alt": "マスクと耳栓を配ったから対策OK！"
        },
        "answerFigure": {
          "asset": "work-environment-management-a1",
          "alt": "まず発生源と環境そのものを直す！　発生源と環境改善が最優先"
        }
      },
      {
        "perspective": "視点2：「感覚で大丈夫」ではなく測定と管理区分（第1〜第3）で客観判断する",
        "cueQuestion": "照明の明るさも暑さも化学物質のニオイも、現場のベテランが『今日は大丈夫そうだな』って肌感覚で判断すれば十分じゃないの？",
        "aiAnswer": "人間の五感は慣れや個人差が大きいし、無臭の有害ガスやじわじわ効く熱中症・照度不足による検査見逃しは感覚では絶対に気づけないんだ！だからこそWBGT（暑さ指数）・照度計・騒音計・作業環境測定で数値化し、第1〜第3管理区分に照らして『第3管理区分なら直ちに環境改善』と客観ルールで動くんだよ。",
        "questionConclusion": "人の感覚は暑さや毒を見落とす",
        "points": [
          "温熱（WBGT）・照明（照度・グレア）・騒音・化学物質は人間の感覚に頼らず計器で定量測定し、法定基準や管理区分（第1〜第3）に基づいて客観的に改善要否を判断する。",
          "良好な作業環境は労働災害・職業性疾病の防止だけでなく、検査の見逃し低減や集中力維持を通じて品質・生産性の向上にも直結する。"
        ],
        "questionFigure": {
          "asset": "work-environment-management-q2",
          "alt": "ニオイもしないし大丈夫でしょ！"
        },
        "answerFigure": {
          "asset": "work-environment-management-a2",
          "alt": "計器で測り、管理区分で即アクション！　客観測定と管理区分で安全を守る"
        }
      }
    ],
    "quizzes": [
      {
        "question": "騒音や有害粉じんが発生する職場の労働衛生対策として、最も優先順位が高いアプローチはどれか。",
        "choices": [
          "有害物質の代替・設備の密閉化・局所排気装置や防音カバーの設置など、発生源および作業環境そのものを改善する",
          "環境は一切変えず、作業者に高価な耳栓とマスクだけを配布して我慢して働いてもらう",
          "異常を感じた作業者だけが自主的に窓を開けるルールにしておく"
        ],
        "answerIndex": 0,
        "explanation": "保護具の着用は装着漏れや負担を伴う最終手段です。まず有害要因の除去・代替や密閉・局所排気といった作業環境管理を最優先で実施します。"
      },
      {
        "question": "労働衛生の「3管理」の組み合わせとして、正しいものはどれか。",
        "choices": [
          "予算管理、採用管理、広告管理",
          "在庫管理、購買管理、納期管理",
          "作業環境管理、作業管理、健康管理"
        ],
        "answerIndex": 2,
        "explanation": "職場環境を整える「作業環境管理」、作業方法や保護具・時間を管理する「作業管理」、健康診断や事後措置を行う「健康管理」の3つが労働衛生の3管理です。"
      }
    ],
    "related": {
      "prerequisites": [
        "industrial-safety-health-act"
      ],
      "extensions": [
        "ergonomics"
      ]
    }
  }
};
