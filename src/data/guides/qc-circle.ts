export default {
  "id": "qc-circle",
  "title": "QCサークル活動（小集団活動）",
  "href": "/guides/engineer/qc-circle",
  "category": "quality",
  "domainId": "management",
  "registeredOn": "2026-12-09",
  "number": 265,
  "summary": "現場の仲間5〜8人くらいでチームを組み、「自分たちの職場をもっと良くしよう！」と自主的に知恵を出し合う改善クラブ。",
  "unified_group": "TQM・品質経営・ISO",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "QC Circle Activity"
    ]
  },
  "related": [
    {
      "id": "term-255",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "qc-story",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "daily-management",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "QCサークル活動（小集団活動）",
    "english": "QC Circle Activity",
    "formalDefinition": "同じ職場内で働く第一線のメンバーが少人数のグループ（サークル）を自主的に結成し、QC手法やQCストーリーを活用して職場の品質向上・改善・自己啓発・相互啓発を継続的に推進する小集団活動。",
    "definitionSource": "日科技連『QCサークル綱領』・QC検定（2級・3級）に基づく。",
    "plainSummary": "現場の仲間5〜8人くらいでチームを組み、「自分たちの職場をもっと良くしよう！」と自主的に知恵を出し合う改善クラブ。不良を減らすだけでなく、メンバー同士が学び合って成長し、働きがいのある職場をつくるのが本当の狙いです。",
    "certifications": [
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "qc-circle-concept",
      "lead": "QCサークル活動（小集団活動）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "TQM（総合的品質管理）",
            "termId": "term-255"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "QCストーリー（問題解決型・課題達成型）",
            "termId": "qc-story"
          },
          {
            "label": "自主保全",
            "termId": "autonomous-maintenance"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "日常管理（SDCAとPDCA）",
            "termId": "daily-management"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「会社からの命令で残業してやらされる義務活動」の誤解",
        "cueQuestion": "QCサークルって、上司から『今期は不良を半減しろ！』ってノルマを押し付けられて、仕事終わりに嫌々グラフを書かされる活動でしょ？",
        "aiAnswer": "そうなっていたら本来のQCサークルとは真逆だよ！QCサークルの命は『自主性』と『人材育成』。自分たちが毎日困っている身近なテーマを自分たちで選び、データを使って解決する成功体験を積むことで、メンバーの能力と職場のチームワークを育てるのが目的なんだ。",
        "questionConclusion": "強制ノルマでは形骸化する",
        "points": [
          "QCサークル活動は単なるコスト削減や不良低減の手段ではなく、メンバーの自己啓発・相互啓発と明るく働きがいのある職場づくりを第一の理念とする。",
          "経営層・管理職の役割はテーマを強制することではなく、活動時間の確保・教育機会の提供・発表の場での正当な承認といった支援環境を整えること。"
        ],
        "questionFigure": {
          "asset": "qc-circle-q1",
          "alt": "やらされ感でヘトヘトだよ…"
        },
        "answerFigure": {
          "asset": "qc-circle-a1",
          "alt": "自分たちの困りごとを楽しく解決！　自主性と支援で人が育つ"
        }
      },
      {
        "perspective": "視点2：「テーマが大きすぎて終わらない」「発表して終わり」の罠",
        "cueQuestion": "せっかくサークルを組んだから、会社全体の売上を2倍にするくらいのビッグテーマに挑戦して、発表会で拍手をもらったら解散しよう！",
        "aiAnswer": "QCサークルで成功するコツは『自分たちの手が届く身近なテーマ』を選ぶことだよ！たとえば『工具を探す時間を減らす』『帳票の記入ミスをなくす』なら3〜6か月で確実に成果が出るし、解決した仕組みを標準化して次のテーマへ継続することで職場がどんどん強くなるんだ。",
        "questionConclusion": "背伸びと一過性で続かない",
        "points": [
          "テーマは自職場でデータ取得・対策・効果確認まで完結できる身近な範囲に絞ることで、全員参加と達成感が生まれる。",
          "1回の発表会で終わらせず、効果の出た対策を日常管理へ定着（標準化）させ、次のテーマへつなげる継続性が職場体質を変える。"
        ],
        "questionFigure": {
          "asset": "qc-circle-q2",
          "alt": "大きすぎて手が出ないし発表で燃え尽きた…"
        },
        "answerFigure": {
          "asset": "qc-circle-a2",
          "alt": "身近な成功と標準化を積み重ねる！　身近なテーマと継続が成功の鍵"
        }
      }
    ],
    "quizzes": [
      {
        "question": "QCサークル活動（小集団活動）の基本理念として、最も重視されている考え方はどれか。",
        "choices": [
          "人間性を尊重し、メンバーの自己啓発・相互啓発を通じて明るい職場と企業の体質改善を実現すること",
          "現場の作業者から一切の意見を求めず、本社が決めたマニュアルだけを無言で守らせること",
          "優秀なリーダー1人だけが全作業を代行し、他のメンバーは活動に参加させないこと"
        ],
        "answerIndex": 0,
        "explanation": "QCサークル綱領では、人間の能力発揮（自己啓発・相互啓発）、生きがいのある明るい職場づくり、企業体質への寄与の3点が基本理念とされています。"
      },
      {
        "question": "QCサークル活動を形骸化させず継続的に成果を出すための、管理職（上司）の適切な関わり方はどれか。",
        "choices": [
          "自主性を尊重する名目で、活動状況や困りごとには一切関心を持たず完全に放置する",
          "サークルのテーマと数値ノルマをすべて一方的に指定し、未達なら罰則を与える",
          "活動時間の確保やQC手法の教育支援を行い、現場の自主的なテーマ選定と成果を適切に承認する"
        ],
        "answerIndex": 2,
        "explanation": "強制は自主性を奪い、無関心な放置は孤立と停滞を招きます。環境整備・教育・承認による伴走支援が管理職の重要な役割です。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-255"
      ],
      "extensions": [
        "qc-story",
        "daily-management"
      ]
    }
  }
};
