export default {
  "id": "global-sourcing",
  "title": "グローバル調達とマルチソーシング",
  "href": "/guides/engineer/global-sourcing",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": ["production"],
  "registeredOn": "2026-12-09",
  "number": 216,
  "summary": "世界じゅうから安くて良い部品を探すのが「グローバル調達」。でも1か国・1社だけに頼り切ると、災害や地政学リスクで一瞬にして工場が止まります。",
  "unified_group": "調達・購買・SCM計画",
  "index": {
    "field": "production",
    "theme": "supply",
    "secondary": [],
    "themeTags": [
      "logistics"
    ],
    "processTags": [
      "ship"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Global Sourcing & Multi-Sourcing"
    ]
  },
  "related": [
    {
      "id": "term-088",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "procurement-strategy",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-093",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-086",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "グローバル調達とマルチソーシング",
    "english": "Global Sourcing & Multi-Sourcing",
    "formalDefinition": "世界中の最適な地域・企業からコスト・技術・供給力の観点で資材を調達する「グローバル調達」と、特定1社への依存を避けて複数の仕入先・地域へ発注を分散し供給途絶リスクに備える「マルチソーシング（複数社購買）」の調達戦略。",
    "definitionSource": "ビジネス・キャリア検定（ロジスティクス管理・生産管理）・技術士（経営工学部門）のグローバルSCMリスク管理に基づく。",
    "plainSummary": "世界じゅうから安くて良い部品を探すのが「グローバル調達」。でも1か国・1社だけに頼り切ると、災害や地政学リスクで一瞬にして工場が止まります。複数社・複数地域に分散して保険をかけるのが「マルチソーシング」です。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "pe-ie" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "global-sourcing-concept",
      "lead": "グローバル調達とマルチソーシング"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "SCMリスク",
            "termId": "term-088"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "購買管理（集中購買・分散購買）",
            "termId": "procurement-strategy"
          },
          {
            "label": "サプライチェーン強靭化",
            "termId": "term-093"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "レジリエンス",
            "termId": "term-086"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「一番安い1社に全部まとめれば最強」という単価偏重の罠",
        "cueQuestion": "1社にまとめて頼むシングルソーシングの方が、単価も下がるし品質のすり合わせもしやすいよね。わざわざ高い2社目と付き合うのはムダじゃない？",
        "aiAnswer": "平時の単価だけ見れば確かにそう見えるよね。でも、もしその1社が地震・火災・港湾封鎖・倒産で止まったら、自社工場も数日で全面停止して何億円もの機会損失が出るんだ。単価の数パーセントを節約したつもりが、1回の供給途絶で何年分の利益も吹き飛ぶからこそ、リスク分散が不可欠なんだよ。",
        "questionConclusion": "1社依存は停止リスクが致命的",
        "points": [
          "シングルソーシングは価格交渉力や密接な技術連携に優れる一方、災害・地政学・品質不祥事などで供給が止まると事業全体が停止する致命的リスクを抱える。",
          "重要部品や長リードタイム品では、主購買先と副購買先を組み合わせるマルチソーシングにより、有事の代替生産と競争原理の維持を同時に図れる。"
        ],
        "questionFigure": {
          "asset": "global-sourcing-q1",
          "alt": "最安の1社に全部お任せでバッチリ！"
        },
        "answerFigure": {
          "asset": "global-sourcing-a1",
          "alt": "平時のコストと有事の継続性を両睨み！　供給途絶コストまで含めて設計"
        }
      },
      {
        "perspective": "視点2：「2社から買っているから安心」でも、実は上流が同じ1社だった罠",
        "cueQuestion": "じゃあ、A社とB社の2社から買うマルチソーシングにすれば、もうサプライチェーンの途絶リスクは完璧にゼロだよね！",
        "aiAnswer": "そこがグローバルSCMの有名な盲点『ダイヤモンド構造』だよ！A社とB社に分けていても、さらに奥の2次・3次サプライヤー（Tier2・Tier3）で同じ1社の特殊素材や半導体に依存していたら、そこが止まった瞬間にA社もB社も同時に止まってしまうんだ。だから上流まで遡ったサプライチェーンの見える化が欠かせないよ。",
        "questionConclusion": "1次取引先の分散だけでは不十分",
        "points": [
          "1次サプライヤーを複数化しても、2次・3次の上流工程が特定1社・特定地域に集中している「ダイヤモンド構造」では同時途絶を防げない。",
          "グローバル調達では、為替・関税・輸送リードタイムの変動に加え、上流サプライヤーまでの地図化と定期的な代替調達の訓練が不可欠。"
        ],
        "questionFigure": {
          "asset": "global-sourcing-q2",
          "alt": "2社に分けたからこれで絶対安心！"
        },
        "answerFigure": {
          "asset": "global-sourcing-a2",
          "alt": "2次・3次サプライヤーの集中まで可視化！　上流構造の見える化が真の強靭化"
        }
      }
    ],
    "quizzes": [
      {
        "question": "特定1社に発注を集中させるシングルソーシングと比較したとき、マルチソーシング（複数社購買）を採用する主な目的はどれか。",
        "choices": [
          "災害や地政学リスクなどによる供給途絶への耐性を高めつつ、複数社間の競争原理を働かせること",
          "すべての取引先の品質検査を省略して、管理工数を完全にゼロにすること",
          "輸送距離を意図的に延ばして、海上運賃の支払額を増やすこと"
        ],
        "answerIndex": 0,
        "explanation": "マルチソーシングは、1社・1地域のトラブルで自社生産が止まるリスクを分散し、同時に価格・品質・納期の健全な競争を維持する戦略です。"
      },
      {
        "question": "1次サプライヤーを2社に分散したにもかかわらず、災害時に両社から同時に部品供給が止まってしまう代表的な原因はどれか。",
        "choices": [
          "2社が異なる通貨で請求書を発行していたから",
          "2社の上流にある2次・3次サプライヤーが同じ特定1社や特定地域に集中していたから",
          "2社の社名がアルファベット順で隣り合っていたから"
        ],
        "answerIndex": 1,
        "explanation": "1次取引先が複数でも、さらに上流の素材・半導体などが1拠点に集中する「ダイヤモンド構造」になっていると、同時途絶のリスクが残ります。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-088"
      ],
      "extensions": [
        "procurement-strategy",
        "term-093",
        "term-086"
      ]
    }
  }
};
