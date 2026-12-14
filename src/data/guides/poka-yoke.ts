export default {
  "id": "poka-yoke",
  "title": "ポカヨケ",
  "href": "/guides/engineer/poka-yoke",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": ["design-qa"],
  "registeredOn": "2026-12-09",
  "number": 163,
  "summary": "「気をつけよう！」という精神論に頼らず、電子レンジの扉が開くと加熱が止まる仕組みや、向きが違うと挿せないコネクタのように、「間違えようとしても間違えられない」ようにする現場の知恵袋です。",
  "unified_group": "生産方式・トヨタ生産方式（TPS）",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning"
    ],
    "processTags": [
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Poka-Yoke (Mistake-Proofing)"
    ]
  },
  "related": [
    {
      "id": "jidoka",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "qa-network",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "ポカヨケ",
    "english": "Poka-Yoke (Mistake-Proofing)",
    "formalDefinition": "作業者のうっかりミス（ポカ）による部品の付け忘れ・逆組み・誤投入などが、物理的またはセンサー等の仕組みによってそもそも発生しない、あるいは発生した瞬間に検知・停止されるようにするミス防止の工夫。",
    "definitionSource": "新郷重夫『ポカヨケ』・JIS Z 8141・QC検定・ビジネス・キャリア検定（生産管理オペレーション）に基づく。",
    "plainSummary": "「気をつけよう！」という精神論に頼らず、電子レンジの扉が開くと加熱が止まる仕組みや、向きが違うと挿せないコネクタのように、「間違えようとしても間違えられない」ようにする現場の知恵袋です。",
    "certifications": [
      { "certId": "qc-kentei" },
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "poka-yoke-concept",
      "lead": "ポカヨケ"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "フールプルーフ",
            "termId": "fool-proof"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "自働化（ニンベンのついた自動化）",
            "termId": "jidoka"
          },
          {
            "label": "自主検査（順次点検）",
            "termId": "self-inspection"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "QAネットワーク",
            "termId": "qa-network"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「気合と注意喚起の貼り紙」ではポカは絶対にゼロにならない",
        "cueQuestion": "作業ミスが起きたら、朝礼で『もっと注意して確認しよう！』って気合を入れて、壁に『確認徹底！』って大きなポスターを貼れば再発防止できるよね？",
        "aiAnswer": "人間は疲れたり割り込みが入ったりすると、どんなベテランでも必ずうっかりミスをする生き物なんだ。だから『気をつける』は対策にならないよ。ポカヨケの出発点は『人は間違える前提』に立って、治具の形を変えたりセンサーで取り忘れを検知したりして、仕組み側でミスを封じることなんだ。",
        "questionConclusion": "精神論ではミスは再発する",
        "points": [
          "ポカヨケは「人は必ずミスをする」という前提に立ち、注意喚起や教育といった精神論ではなく、物理形状・治具・センサー等の仕組みでエラーを防ぐ考え方。",
          "単純な案内ピンや専用トレイ、色分けなど低コストな工夫から導入でき、新人もベテランも同じ品質を安定して出せるようになる。"
        ],
        "questionFigure": {
          "asset": "poka-yoke-q1",
          "alt": "気をつけてって何度も言ったのに…"
        },
        "answerFigure": {
          "asset": "poka-yoke-a1",
          "alt": "人が間違えない仕組みを道具に組み込む！　注意力ではなく仕組みで防ぐ"
        }
      },
      {
        "perspective": "視点2：ポカヨケにも「制御式（止める）」と「警報式（知らせる）」の強さの差がある",
        "cueQuestion": "じゃあ、ミスがあったら小さい音で『ピッ』と鳴るブザーを付けておけば、どんな重大な不良も完璧に防げるよね？",
        "aiAnswer": "警報式は気づいてもらいやすいけれど、慣れて聞き流したり忙しくて無視したりするリスクが残るんだ。だから重要度が高い欠陥ほど、間違えたら物理的に組めない『規制・制御式』や、取り忘れたら設備が動かない『停止式』にするのが原則だよ。",
        "questionConclusion": "警報だけでは見逃す恐れあり",
        "points": [
          "ポカヨケは「警報式（音・光で知らせる）」よりも、異常時に設備を止める「停止・制御式」や物理的に誤組付けできない「形状規制式」の方が防止効果が高い。",
          "安全や重要品質に関わる工程では警報式にとどめず、物理的にミスが発生し得ない構造設計へレベルアップさせることが重要。"
        ],
        "questionFigure": {
          "asset": "poka-yoke-q2",
          "alt": "音が鳴ったけど聞こえなかった…"
        },
        "answerFigure": {
          "asset": "poka-yoke-a2",
          "alt": "重要欠陥ほど物理規制・自動停止へ！　重要度に応じて防止強度を選ぶ"
        }
      }
    ],
    "quizzes": [
      {
        "question": "工場でのヒューマンエラー対策として、ポカヨケの考え方に最も合致するものはどれか。",
        "choices": [
          "部品の向きが違うと物理的に嵌まらない治具や、取り忘れを検知して次工程を止めるセンサーを導入する",
          "ミスを起こした作業者に始末書を書かせ、朝礼で注意喚起を毎日繰り返す",
          "最終出荷前の抜き取り検査の人数だけを2倍に増やす"
        ],
        "answerIndex": 0,
        "explanation": "ポカヨケは個人の注意力に頼らず、物理的な形状やセンサー・治具の仕組みによってミスそのものの発生や流出を防ぐアプローチです。"
      },
      {
        "question": "重要品質に関わる工程でポカヨケを設計するとき、最も信頼性が高い防止レベルはどれか。",
        "choices": [
          "作業台の横に小さな注意書きメモを貼るだけの周知方式",
          "誤った手順や逆向きの部品では物理的に組み付けられない、または自動停止する制御・規制方式",
          "1日の終わりに作業者へ「ミスはなかったか」と口頭確認する事後確認方式"
        ],
        "answerIndex": 1,
        "explanation": "注意喚起や事後確認、あるいは聞き流し得る警報だけよりも、物理的に間違えられない構造や自動停止する制御方式の方が確実な再発防止になります。"
      }
    ],
    "related": {
      "prerequisites": [],
      "extensions": [
        "jidoka",
        "qa-network"
      ]
    }
  }
};
