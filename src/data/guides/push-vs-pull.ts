export default {
  "id": "push-vs-pull",
  "title": "プッシュ型生産とプル型生産",
  "href": "/guides/engineer/push-vs-pull",
  "category": "production",
  "domainId": "production",
  "registeredOn": "2026-12-09",
  "number": 159,
  "summary": "「たぶん100個売れるはず！」と予測してどんどん作って送り出すのがプッシュ型、「棚から3個減ったから3個だけ補充して！」と使った分だけ取りに行くのがプル型。",
  "unified_group": "生産計画・工程管理（MRP/TOC）",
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
      "Push vs Pull Production"
    ]
  },
  "related": [
    {
      "id": "term-006",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "term-019",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "kanban",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-048",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "プッシュ型生産とプル型生産",
    "english": "Push vs Pull Production",
    "formalDefinition": "需要予測に基づく生産計画を起点に前工程から後工程へモノを押し出す「プッシュ型生産」と、後工程の実際の消費（売れ行き）に応じて必要な分だけ前工程から引き取る「プル型生産」という2つの生産統制方式。",
    "definitionSource": "JIS Z 8141（生産管理用語）・ビジネス・キャリア検定（生産管理プランニング）・中小企業診断士（運営管理）に基づく。",
    "plainSummary": "「たぶん100個売れるはず！」と予測してどんどん作って送り出すのがプッシュ型、「棚から3個減ったから3個だけ補充して！」と使った分だけ取りに行くのがプル型。回転寿司のレーンに予測で流し続けるか、注文タッチパネルで握るかの違いです。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "sme-consultant" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "push-vs-pull-concept",
      "lead": "プッシュ型生産とプル型生産"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "生産計画",
            "termId": "term-006"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "MRP",
            "termId": "term-019"
          },
          {
            "label": "かんばん方式",
            "termId": "kanban"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "JIT",
            "termId": "term-048"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「プル型が正義でプッシュ型は時代遅れ」の落とし穴",
        "cueQuestion": "プッシュ型は在庫が溜まりやすい悪者で、今の時代はどんな工場でも全部プル型（かんばん）に切り替えればいいんだよね？",
        "aiAnswer": "それは大きな誤解だよ！プル型がうまく機能するのは、需要が比較的安定していて平準化できるとき。もし季節変動が激しい商品や、調達に何ヶ月もかかる長リードタイム部品までプル型だけにすると、注文が来てからでは間に合わず大欠品になるんだ。",
        "questionConclusion": "条件無視のプル化は欠品地獄",
        "points": [
          "プッシュ型は需要予測の誤差が仕掛在庫に直結しやすいが、リードタイムが長い部品手配や季節商材の事前生産には不可欠。",
          "プル型は作りすぎのムダを防げるが、需要の極端な急増や長リードタイム品目には単独では対応しにくい。"
        ],
        "questionFigure": {
          "asset": "push-vs-pull-q1",
          "alt": "全部プル型にすれば在庫ゼロ！"
        },
        "answerFigure": {
          "asset": "push-vs-pull-a1",
          "alt": "特性に合わせて使い分ける！　需要とLTで最適方式は変わる"
        }
      },
      {
        "perspective": "視点2：実務の王道は「プッシュとプルのハイブリッド（デカップリングポイント）」",
        "cueQuestion": "じゃあ、長いリードタイムの部品を使って最終製品を多品種で作る工場はどうすればいいの？",
        "aiAnswer": "そこで使うのがハイブリッド型！共通の半製品や部品調達までは予測ベースの『プッシュ型』で準備しておき、そこから先の最終組立や出荷は実際の注文を受けて動かす『プル型』に切り替えるんだ。この境目をデカップリングポイントと呼ぶんだよ。",
        "questionConclusion": "二者択一では納期と在庫が両立しない",
        "points": [
          "実際のサプライチェーンでは、上流（部品調達・共通加工）をプッシュ型、下流（最終組立・出荷）をプル型にするハイブリッド運用が一般的。",
          "プッシュとプルの切替点（デカップリングポイント）をどこに置くかで、納期短縮と在庫削減のバランスが決まる。"
        ],
        "questionFigure": {
          "asset": "push-vs-pull-q2",
          "alt": "30日かかるのに3日で納品なんて無理…"
        },
        "answerFigure": {
          "asset": "push-vs-pull-a2",
          "alt": "前半プッシュ×後半プルで両立！　切替点の設計が実務の最適解"
        }
      }
    ],
    "quizzes": [
      {
        "question": "プル型生産の基本的な仕組みとして、最も適切な説明はどれか。",
        "choices": [
          "後工程が実際に消費した分だけ、前工程へ補充・生産の指示を出して引き取る方式",
          "需要予測にもとづく月次計画に従い、後工程の在庫状況に関係なく前工程が連続生産して送り出す方式",
          "すべての工程で在庫を一切持たず、原材料の採掘から注文後に開始する方式"
        ],
        "answerIndex": 0,
        "explanation": "プル型生産は後工程の実際の消費（引き取り）をトリガーに前工程が補充生産を行う方式で、代表的な仕組みが「かんばん方式」です。"
      },
      {
        "question": "調達リードタイムが長い共通部品を使いながら、顧客の多様な注文に短納期で応えたい工場で最も有効なアプローチはどれか。",
        "choices": [
          "共通部品の調達・加工まではプッシュ型で準備し、最終組立から出荷をプル型にするハイブリッド運用",
          "すべての部品調達から最終出荷までを完全に需要予測だけのプッシュ型にし、完成品在庫を大量に持つ",
          "調達リードタイムが30日かかる部品も注文が入ってから発注する完全プル型にし、顧客に毎回1ヶ月待ってもらう"
        ],
        "answerIndex": 0,
        "explanation": "上流をプッシュ型、下流をプル型で切り替えるハイブリッド運用（デカップリングポイント設計）により、欠品防止・短納期・在庫圧縮をバランスよく実現できます。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-006"
      ],
      "extensions": [
        "term-019",
        "kanban",
        "term-048"
      ]
    }
  }
};
