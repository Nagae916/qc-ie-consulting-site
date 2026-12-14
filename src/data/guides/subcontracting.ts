export default {
  "id": "subcontracting",
  "title": "外注管理（内外製区分）",
  "href": "/guides/engineer/subcontracting",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": ["production"],
  "registeredOn": "2026-12-09",
  "number": 217,
  "summary": "「自分たちで作る（内製）」か「プロに頼む（外注）」かの見極めと管理のこと。",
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
      "Outsourcing / Make-or-Buy Decision"
    ]
  },
  "related": [
    {
      "id": "term-078",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "procurement-strategy",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "外注管理（内外製区分）",
    "english": "Outsourcing / Make-or-Buy Decision",
    "formalDefinition": "製品を構成する部品や工程について、自社で生産する（内製）か外部の専門企業へ委託する（外注）かを、コスト・生産能力・技術力・機密保持の観点から戦略的に決定し、外注先の品質・納期・原価を管理する活動。",
    "definitionSource": "JIS Z 8141（生産管理用語）・ビジネス・キャリア検定（生産管理プランニング）・中小企業診断士（運営管理）に基づく。",
    "plainSummary": "「自分たちで作る（内製）」か「プロに頼む（外注）」かの見極めと管理のこと。たくさん作るなら設備を買って内製がお得ですが、少量なら外注の方が割安。コストだけでなく「自社の強み（コア技術）を守る視点」も超重要です。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "sme-consultant" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "subcontracting-concept",
      "lead": "外注管理（内外製区分）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "原価管理",
            "termId": "term-078"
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
            "label": "サプライヤー品質管理（購買先評価）",
            "termId": "supplier-quality-management"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "損益分岐点（BEP）",
            "termId": "break-even-point"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「1個あたりの加工費」だけで内製か外注かを決めるミス",
        "cueQuestion": "外注に出すと1個あたり高いけど、社内の機械で作れば材料費だけで安く済むから、少量しか作らない部品でも全部内製にした方が絶対お得だよね！",
        "aiAnswer": "内製には機械の購入費や段取り・保全といった『固定費』が最初にかかるんだよ！生産数量が損益分岐点より少ないと、1個あたりの固定費負担が重すぎて、外注よりずっと割高になっちゃうんだ。数量が少ないうちは外注で変動費化し、需要が確実に大きくなってから内製化を検討するのが基本だよ。",
        "questionConclusion": "固定費を忘れると少量で大赤字",
        "points": [
          "内製は初期の固定費が大きい代わりに変動費が小さく、外注は固定費が小さい代わりに変動費（外注単価）が大きいというコスト構造の違いがある。",
          "内外製区分の経済性判定は、単価だけでなく固定費を含めた総コストと想定生産数量（損益分岐数量）を比較して行う。"
        ],
        "questionFigure": {
          "asset": "subcontracting-q1",
          "alt": "1個あたり安いから機械を買って内製だ！"
        },
        "answerFigure": {
          "asset": "subcontracting-a1",
          "alt": "損益分岐数量を境に有利・不利が逆転！　固定費と生産数量で判定する"
        }
      },
      {
        "perspective": "視点2：「安いから全部外注」で自社の技術が空洞化するリスク",
        "cueQuestion": "じゃあ逆に、コスト計算して外注の方が少しでも安くなる工程は、片っ端から全部外注に出しちゃえば会社が身軽になって最強だよね？",
        "aiAnswer": "コストだけで決めると危険なワナにはまるよ！製品の競争力を決める『コア技術』や機密性の高い工程まで外注に出すと、社内にノウハウが育たなくなり、外注先に価格や納期の主導権を握られてしまうんだ。コア技術は内製で磨き、汎用工程や需要のピーク分を外注で補うのが強い企業の鉄則だよ。",
        "questionConclusion": "安易な外注は技術空洞化を招く",
        "points": [
          "内外製区分は短期コストだけでなく、コア技術の蓄積・機密保持・品質保証力・繁閑の負荷平準化といった中長期の戦略要因を含めて判断する。",
          "外注を活用する場合も丸投げにせず、図面・品質基準の明確化と定期的な評価・技術支援によってパートナーシップを築くことが外注管理の要。"
        ],
        "questionFigure": {
          "asset": "subcontracting-q2",
          "alt": "全部外注にしたら中身が空っぽに…"
        },
        "answerFigure": {
          "asset": "subcontracting-a2",
          "alt": "コア技術は内製、汎用・繁閑差は外注！　戦略と技術保全を含めて判断"
        }
      }
    ],
    "quizzes": [
      {
        "question": "内製と外注を総コストの面から比較したとき、一般に「内製の方が有利」になりやすい条件はどれか。",
        "choices": [
          "社内に必要な技術も設備もなく、納期が明日に迫っている場合",
          "今後1回だけ試作品を数個作る予定で、専用の高額設備を新規購入する必要がある場合",
          "想定される生産数量が損益分岐数量を大きく上回り、設備の固定費を十分に回収できる場合"
        ],
        "answerIndex": 2,
        "explanation": "内製は初期の固定費が大きい一方、1個あたりの変動費を抑えやすいため、生産数量が損益分岐点を超える大量生産ほど総コストで有利になります。"
      },
      {
        "question": "コスト試算上は外注の方がやや割安であっても、あえて「内製」を選択すべきケースとして最も適切なものはどれか。",
        "choices": [
          "製品の競争力の源泉となるコア技術や高度な機密情報を含み、社内にノウハウを蓄積し続ける必要がある工程",
          "市場に多数の専門業者が存在し、品質差がほとんどない汎用的な梱包作業",
          "季節変動で年に数週間だけ発生する一時的な生産能力不足の補充"
        ],
        "answerIndex": 0,
        "explanation": "コア技術や機密工程を安易に外注すると技術空洞化や交渉力低下を招くため、短期的なコスト差だけで判断せず戦略的に内製を維持します。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-078"
      ],
      "extensions": [
        "procurement-strategy"
      ]
    }
  }
};
