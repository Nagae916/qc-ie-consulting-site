export default {
  "id": "double-bin",
  "title": "ダブルビン方式（2棚法）",
  "href": "/guides/engineer/double-bin",
  "category": "production",
  "domainId": "production",
  "secondaryDomains": ["logistics"],
  "registeredOn": "2026-12-07",
  "number": 210,
  "summary": "お家のシャンプーやティッシュで「1本目が空になって予備を開けたら、すぐ次の1本を買う」のと同じ仕組み。",
  "unified_group": "在庫管理・発注理論",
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
      "Two-Bin System"
    ]
  },
  "related": [
    {
      "id": "term-027",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "reorder-point",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "ダブルビン方式（2棚法）",
    "english": "Two-Bin System",
    "formalDefinition": "同じ品目の在庫を2つの容器・棚（ビン）に分けて保管し、1つ目の棚が空になったタイミングで自動的に一定量を発注し、補充が届くまでの間は2つ目の棚から払い出して使う簡易的な定量発注方式。",
    "definitionSource": "JIS Z 8141（生産管理用語）・ビジネス・キャリア検定（生産管理／ロジスティクス管理）の在庫管理手法に基づく。",
    "plainSummary": "お家のシャンプーやティッシュで「1本目が空になって予備を開けたら、すぐ次の1本を買う」のと同じ仕組み。いちいち在庫数を数えたりPCに入力したりしなくても、ネジや消耗品を欠品なく回せます。",
    "certifications": [
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "double-bin-concept",
      "lead": "ダブルビン方式（2棚法）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "ABC分析",
            "href": "/guides/engineer/abc-analysis"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "定量発注方式（発注点方式）",
            "href": "/guides/engineer/reorder-point"
          },
          {
            "label": "かんばん方式（将来接続予定）"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "現品管理（先入先出・ロケーション）（将来接続予定）"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「在庫数を毎日数えないと管理できない」の誤解",
        "cueQuestion": "ネジやワッシャーが何千種類もあるのに、毎日システムに払出数を入力して在庫を数えるの、現場がパンクしそう…",
        "aiAnswer": "単価が安くて点数が多いC品目に厳密な台帳管理をするのは、管理コストのムダだよ。ダブルビン方式なら『1箱目が空＝発注点到達』と見た目だけでわかるから、出庫記録ゼロでも定量発注が回るんだ。",
        "questionConclusion": "安い部品に高い管理費は赤字",
        "points": [
          "ダブルビン方式は、実質的に「定量発注方式（発注点方式）」を現品だけで運用する簡易手法。",
          "ABC分析のC品目（単価が安く種類が多いネジ・消耗品など）に適用すると、管理工数を劇的に減らせる。"
        ],
        "questionFigure": {
          "asset": "double-bin-q1",
          "alt": "1本ずつ数えないと欠品しちゃう！"
        },
        "answerFigure": {
          "asset": "double-bin-a1",
          "alt": "空になったら発注！数えなくてOK　見た目が発注点、記帳の手間ゼロ"
        }
      },
      {
        "perspective": "視点2：「どちらの棚から使っても同じ」にすると破綻する",
        "cueQuestion": "棚Aと棚Bの2つがあるなら、取り出しやすいほうから交互に使って、両方減ってきたらまとめて発注すればいいよね？",
        "aiAnswer": "それは絶対NG！2つの棚から同時に使うと『1つ目が空になった＝発注点』という合図が壊れて、気づいたときには両方空っぽ（欠品）になるんだ。必ず『1つを使い切ってから次を開ける』ルールと、2つ目の棚に『調達リードタイム中の消費量＋安全在庫』を入れる設計が必須だよ。",
        "questionConclusion": "両方から使うと発注サインが消える",
        "points": [
          "2つ目の棚（予備棚）の容量は「調達リードタイム中の需要＋安全在庫（＝発注点）」以上に設計する。",
          "「必ず1つ目を使い切ってから2つ目を開ける」運用を守ることで、発注漏れ防止と先入先出（FIFO）を同時に達成できる。"
        ],
        "questionFigure": {
          "asset": "double-bin-q2",
          "alt": "両方あるし、まだ大丈夫！"
        },
        "answerFigure": {
          "asset": "double-bin-a2",
          "alt": "使い切りルールで先入先出も実現！　1棚使い切り＋2棚目に発注点分"
        }
      }
    ],
    "quizzes": [
      {
        "question": "ダブルビン方式（2棚法）の適用に最も適している品目はどれか。",
        "choices": [
          "ABC分析のC品目に該当する、単価が安く使用頻度が安定したネジや事務消耗品",
          "ABC分析のA品目に該当する、1個数百万円の特注精密ユニット",
          "季節限定で一度しか発注しない、流行性の高いアパレル商品"
        ],
        "answerIndex": 0,
        "explanation": "ダブルビン方式は厳密な出庫記帳を省く簡易発注方式のため、管理コストを抑えたい低単価・多点数のC品目に最適です。"
      },
      {
        "question": "ダブルビン方式で欠品を防ぐために、2つ目の棚（予備棚）に設定すべき在庫量の考え方として正しいものはどれか。",
        "choices": [
          "発注から納品までのリードタイム中の消費量と安全在庫を合わせた量",
          "1つ目の棚と同じ量であれば、リードタイムの長さにかかわらず最小限でよい",
          "過去1年分の総消費量をすべて収められるだけの最大量"
        ],
        "answerIndex": 0,
        "explanation": "1つ目の棚が空になって発注したあと、補充が届くまで2つ目の棚だけで持ちこたえる必要があるため、予備棚には発注点相当（リードタイム中消費量＋安全在庫）を収めます。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-027"
      ],
      "extensions": [
        "reorder-point"
      ]
    }
  }
};
