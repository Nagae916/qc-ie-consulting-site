export default {
  "id": "seven-wastes",
  "title": "7つのムダ",
  "href": "/guides/engineer/seven-wastes",
  "category": "production",
  "domainId": "production",
  "registeredOn": "2026-12-09",
  "number": 164,
  "summary": "お客さまがお金を払ってくれる「価値ある作業」以外の動きを、7つのタイプに分けて見える化したチェックリスト。",
  "unified_group": "作業管理・IE・レイアウト",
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
      "Seven Wastes (Muda)"
    ]
  },
  "related": [
    {
      "id": "term-048",
      "role": "prerequisite",
      "reason": "前提"
    }
  ],
  "platform": {
    "term": "7つのムダ",
    "english": "Seven Wastes (Muda)",
    "formalDefinition": "トヨタ生産方式において、顧客への付加価値を生まないのにコストだけを増やす現場の非効率を「作りすぎ」「手待ち」「運搬」「加工そのもの」「在庫」「動作」「不良をつくる」の7種類に分類した改善の着眼点フレームワーク。",
    "definitionSource": "大野耐一『トヨタ生産方式』・ビジネス・キャリア検定（生産管理オペレーション）・中小企業診断士（運営管理）に基づく。",
    "plainSummary": "お客さまがお金を払ってくれる「価値ある作業」以外の動きを、7つのタイプに分けて見える化したチェックリスト。中でも一番の親玉は「作りすぎのムダ」で、他のムダを次々と呼び寄せてしまいます。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "sme-consultant" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "seven-wastes-concept",
      "lead": "7つのムダ"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "JIT",
            "termId": "term-048"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "ECRSの原則",
            "termId": "ecrs-principles"
          },
          {
            "label": "5S（整理・整頓・清掃・清潔・躾）",
            "termId": "five-s"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "動作経済の原則",
            "termId": "principles-of-motion-economy"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「一生懸命動いている＝仕事をしている」の錯覚",
        "cueQuestion": "うちの現場はみんな汗をかいて走り回って部品を運んだり探したりしてるから、ムダなんてほとんどないはずだよ！",
        "aiAnswer": "トヨタ生産方式では『動き』と『働き』をハッキリ区別するんだ！お客さまがお金を払うのは『部品を加工・組み立てて価値を変える瞬間（正味作業）』だけ。遠くまで歩いて運ぶのも、工具を探すのも、汗をかいていても価値ゼロの『動作のムダ・運搬のムダ』なんだよ。",
        "questionConclusion": "忙しい動きと働きは別物",
        "points": [
          "現場改善では「動いていること（動き）」と「顧客に価値を生み出していること（働き）」を厳密に区別する。",
          "運搬・探索・持ち替えなどの動きを減らし、作業者の負担を軽くしながら正味作業の比率を高めるのが7つのムダ取りの本質。"
        ],
        "questionFigure": {
          "asset": "seven-wastes-q1",
          "alt": "みんな休まず動いてるから高効率！"
        },
        "answerFigure": {
          "asset": "seven-wastes-a1",
          "alt": "価値を生む『働き』だけを残す！　顧客基準で付加価値を見極める"
        }
      },
      {
        "perspective": "視点2：なぜ「作りすぎのムダ」が7つの中で最悪の親玉なのか",
        "cueQuestion": "手が空いたときに先の分まで多めに作っておけば、機械の稼働率も上がるし欠品も防げて一石二鳥じゃないの？",
        "aiAnswer": "実はそれが一番危ないんだ！必要以上に作ると、まず『在庫のムダ』が増え、置き場へ運ぶ『運搬のムダ』や積み替える『動作のムダ』が生まれ、さらに後から設計変更や不具合が見つかると山積み全部が『不良のムダ』になる。しかも倉庫がいっぱいで問題が隠れてしまうから、最悪のムダと呼ばれるんだよ。",
        "questionConclusion": "作りすぎは最大の悪玉ムダ",
        "points": [
          "7つのムダの中でも「作りすぎのムダ」は、在庫・運搬・動作・不良といった他のムダを次々と誘発し、さらに現場の異常を隠してしまうため最悪とされる。",
          "手待ちが見えても無理に作り溜めせず、その空き時間を段取り改善や設備点検、多能工化に充てるのが正しい生産管理。"
        ],
        "questionFigure": {
          "asset": "seven-wastes-q2",
          "alt": "先に作っておけば安心でお得！"
        },
        "answerFigure": {
          "asset": "seven-wastes-a2",
          "alt": "1つの作りすぎが他のムダを全部呼ぶ！　作りすぎを止めれば連鎖が断てる"
        }
      }
    ],
    "quizzes": [
      {
        "question": "トヨタ生産方式の「7つのムダ」の中で、他のムダを次々と誘発し現場の問題を隠してしまうため「最悪のムダ」とされるものはどれか。",
        "choices": [
          "手待ちのムダ",
          "動作のムダ",
          "作りすぎのムダ"
        ],
        "answerIndex": 2,
        "explanation": "作りすぎのムダは、不要な在庫・運搬・保管スペース・管理工数を発生させ、不良が起きた際の廃棄量まで膨らませるため最悪のムダと位置づけられます。"
      },
      {
        "question": "7つのムダを見抜くうえで基本となる「動き」と「働き」の違いとして、最も適切な説明はどれか。",
        "choices": [
          "顧客が対価を払う付加価値を生み出す作業が「働き」であり、価値を生まない歩行や探索などは「動き（ムダ）」である",
          "機械が自動で動くことを「動き」、人間が手作業で行うことをすべて「働き」と呼ぶ",
          "工場内を1日に歩く距離が長いほど「働き」が大きいと評価される"
        ],
        "answerIndex": 0,
        "explanation": "忙しく動き回っていても顧客への付加価値を生まなければムダです。付加価値を生む正味作業（働き）とそれ以外を切り分ける視点が改善の第一歩になります。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-048"
      ],
      "extensions": []
    }
  }
};
