export default {
  "id": "procurement-strategy",
  "title": "購買管理（集中購買・分散購買）",
  "href": "/guides/engineer/procurement-strategy",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": ["production"],
  "registeredOn": "2026-12-09",
  "number": 215,
  "summary": "工場ごとにバラバラに買うか（分散購買）、本社でまとめて大量買いして値引きを引き出すか（集中購買）の戦略選び。",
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
      "Centralized vs Decentralized Purchasing"
    ]
  },
  "related": [
    {
      "id": "term-020",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "subcontracting",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "購買管理（集中購買・分散購買）",
    "english": "Centralized vs Decentralized Purchasing",
    "formalDefinition": "必要な資材・部品・サービスを適正な品質・数量・納期・価格（QCD）で調達する管理活動のうち、全社の発注を本社部門に集約する「集中購買」と、各工場・事業部が独自に発注する「分散購買」の使い分けを含む購買組織戦略。",
    "definitionSource": "ビジネス・キャリア検定（生産管理プランニング・ロジスティクス管理）・JIS Z 8141に基づく。",
    "plainSummary": "工場ごとにバラバラに買うか（分散購買）、本社でまとめて大量買いして値引きを引き出すか（集中購買）の戦略選び。共通部品はまとめて安く買い、急ぎの特殊品は現場で素早く買う「いいとこ取り」が実務の王道です。",
    "certifications": [
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "procurement-strategy-concept",
      "lead": "購買管理（集中購買・分散購買）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "SCM",
            "termId": "term-020"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "外注管理（内外製区分）",
            "termId": "subcontracting"
          },
          {
            "label": "サプライヤー品質管理（購買先評価）",
            "termId": "supplier-quality-management"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「全部まとめて集中購買すれば一番お得」の落とし穴",
        "cueQuestion": "本社で全部まとめて買えばボリュームディスカウントで安くなるんだから、事務用品から修理部品まで100パーセント集中購買にすれば完璧だよね！",
        "aiAnswer": "確かに共通の鋼材や梱包資材は集中購買のメリットが大きいよ。でも、工場ごとの特注部品や緊急の保全部品まで本社経由にすると、手続きが遅れてライン停止の損失の方が高くついたり、現場の細かいニーズに合わない品が届いたりするんだ。",
        "questionConclusion": "過度な集中は現場対応が遅れる",
        "points": [
          "集中購買は大量発注による価格交渉力・仕様の標準化・コンプライアンス統制に強い反面、手続きの遅延や現場ニーズとの乖離が起きやすい。",
          "分散購買は緊急対応や地域密着の迅速調達に強い反面、重複発注や価格のばらつき、購買ノウハウの分散を招きやすい。"
        ],
        "questionFigure": {
          "asset": "procurement-strategy-q1",
          "alt": "本社の承認待ちで工場が止まった…"
        },
        "answerFigure": {
          "asset": "procurement-strategy-a1",
          "alt": "品目の性質で集中と分散を使い分け！　ハイブリッド購買が実務の最適解"
        }
      },
      {
        "perspective": "視点2：「契約だけ集中、発注は分散」という折衷（併用）モデル",
        "cueQuestion": "集中購買の安さも欲しいし、分散購買のスピードも欲しいんだけど、そんな都合のいい買い方ってあるの？",
        "aiAnswer": "実は実務でよく使われるのが『基本契約は本社（集中）、日々の納入指示は各工場（分散）』という併用方式だよ！本社が年間ボリュームを束ねて有利な単価と品質条件を決めておき、日々の必要なタイミングと数量は各工場から直接オーダーすれば、安さとスピードを両取りできるんだ。",
        "questionConclusion": "二者択一だと弱点が残る",
        "points": [
          "実務では完全な集中・分散の二者択一ではなく、本社が基本契約と単価を交渉し、各拠点が枠内で直接発注する併用方式（折衷購買）が広く採用される。",
          "購買管理では単価（C）だけでなく、欠品による機会損失・品質不良・納期遅延まで含めた総調達コスト（TCO）で組織形態を設計することが重要。"
        ],
        "questionFigure": {
          "asset": "procurement-strategy-q2",
          "alt": "安さとスピードどっちを諦めるの？"
        },
        "answerFigure": {
          "asset": "procurement-strategy-a2",
          "alt": "契約は集中、日々の発注は現場で即レス！　契約集中と発注分散で両立"
        }
      }
    ],
    "quizzes": [
      {
        "question": "集中購買を全社で導入した際に期待できる代表的なメリットはどれか。",
        "choices": [
          "各工場が本社の承認を経ずに、近隣の商店から毎日自由に独自ブランドを購入できること",
          "各拠点の需要を束ねた大量発注による価格交渉力の向上と、購買仕様・手続きの標準化",
          "すべての取引先との契約書作成を省略し、口約束だけで取引を完結できること"
        ],
        "answerIndex": 1,
        "explanation": "集中購買は全社ボリュームをまとめることによるボリュームディスカウントや、品質基準・取引条件の統一、ガバナンス強化が大きな強みです。"
      },
      {
        "question": "集中購買の価格優位性と分散購買の迅速性を両立させるために、多くの企業で採用されている実務的な運用方法はどれか。",
        "choices": [
          "奇数月は集中購買、偶数月は分散購買に毎月切り替える",
          "すべての購買業務を完全に停止し、必要な資材はすべて社内で手作りする",
          "本社が取引先との基本契約や単価をまとめて交渉し、日々の納入指示や発注は各工場から直接行う"
        ],
        "answerIndex": 2,
        "explanation": "基本契約と価格交渉を本社に集約しつつ、日々のコールオフ（納入指示）を各拠点に任せる併用方式により、低コストと高スピードを両立できます。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-020"
      ],
      "extensions": [
        "subcontracting"
      ]
    }
  }
};
