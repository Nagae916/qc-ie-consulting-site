export default {
  "id": "term-011",
  "title": "平均故障間隔（MTBF）",
  "category": "quality",
  "summary": "修復して使い続ける設備について、故障に至るまでの稼働時間を故障件数で割った平均です。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/qc/mtbf",
  "index": {
    "field": "quality",
    "theme": "reliability",
    "secondary": [
      "production",
      "data"
    ],
    "themeTags": [
      "methods",
      "planning"
    ],
    "processTags": [
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "Mean Time Between Failures"
    ]
  },
  "related": [
    {
      "id": "term-013",
      "role": "companion",
      "reason": "故障まで平均何時間動くかを、同じ包装機の記録で読み取ります。"
    },
    {
      "id": "term-010",
      "role": "companion",
      "reason": "同じ設備の記録から、修復にかかる時間と、次に故障するまで動く時間を分けられます。"
    },
    {
      "id": "term-012",
      "role": "companion",
      "reason": "修復して使い続ける設備と、故障したら交換する部品では、どこからどこまで測るかが違います。"
    },
    {
      "id": "term-009",
      "role": "companion",
      "reason": "故障までの平均時間と、指定条件・期間で故障せず機能する度合いの違いが分かります。"
    }
  ],
  "platform": {
    "format": "compact",
    "term": "MTBF（平均故障間隔）",
    "english": "Mean Time Between Failures",
    "plainSummary": "数値が大きいほど「壊れにくい（信頼性が高い）」ことを示す。",
    "formalDefinition": "修理して繰り返し使う設備やシステムにおいて、ある故障から次の故障が発生するまでの平均稼働時間（Mean Time Between Failures）。数値が大きいほど「壊れにくい（信頼性が高い）」ことを示す。",
    "definitionComparisons": [
      [
        "基本公式",
        "MTBF = 総稼働時間 ÷ 故障回数"
      ],
      [
        "稼働率との関係",
        "固有稼働率 = MTBF ÷ (MTBF + MTTR)（MTBFを伸ばすか、MTTRを縮めることで稼働率が上がる）"
      ]
    ],
    "certifications": [],
    "diagram": {
      "kind": "motion",
      "lead": "MTBFが伸びるほど稼働率は上がるが、一定水準を超えると伸びが緩やかになり、MTTR短縮との併用が効いてくる。"
    },
    "workbench": "mtbf",
    "dialogue": [
      {
        "perspective": "視点1：保全・現場の目線",
        "cueQuestion": "MTBFって、要は「設備がどれくらい長持ちするか」ってことキュ？MTTRと名前がそっくりで、現場の報告書で見るたびにどっちがどっちか迷うキュ。",
        "aiAnswer": "MTBFは「次に壊れるまでの平均時間」、つまりタフさのものさしピヨ！BはBetween（間隔）だから、故障と故障のあいだに元気に動けた時間の平均を見るピヨ。時間が長いほど頼もしい設備になるピヨ。",
        "points": [
          "MTBFは「修理して使い続ける設備（修理系）」の指標です。電球のように使い捨ての部品にはMTTF（平均故障時間）を使う点も押さえておきましょう。"
        ]
      },
      {
        "perspective": "視点2：設計・経営の目線",
        "cueQuestion": "じゃあ、予算をかけてでもMTBFをとことん伸ばせば完璧キュ？絶対に壊れない設備を作れれば、稼働率もずっと高いままな気がするキュ。",
        "aiAnswer": "壊れにくさ一点張りだと、コストが跳ね上がるピヨ！稼働率はMTBFとMTTRのバランスで決まるから、高価な部品で寿命を延ばすだけでなく、予備品やモジュール化で直しやすくする手もセットで考えるのが実務の定石ピヨ。",
        "points": [
          "MTBFを2倍にする投資より、MTTRを半分にする改善の方が安く早く効くケースも多々あります。両方並べて費用対効果を見るのがIE・保全の腕の見せどころです。"
        ]
      }
    ],
    "practice": [
      "予防保全の周期設計：過去データからMTBFを算出し、故障が起きる前に部品を交換する==定期保全の間隔==を決める。",
      "設備選定・ベンダー評価：新規ライン導入時に、カタログ上のMTBFと保守体制（MTTR）をセットで比較し、==ライフサイクルコスト==を見積もる。",
      "停止ロス改善（TPM・OEE）：チョコ停や突発故障が多いボトルネック工程で、==MTBF推移を月次トラッキング==して対策効果を検証する。"
    ],
    "quizzes": [
      {
        "question": "ある製造設備で、故障の起きる頻度や稼働時間の合計は変わらないまま、修理にかかる時間だけが半分に短縮されました。このときのMTBFと稼働率の変化として正しいものはどれですか。",
        "choices": [
          "MTBFは変わらず稼働率は向上する",
          "MTBFが長くなり稼働率も向上する",
          "MTBFが短くなり稼働率は変わらない"
        ],
        "answerIndex": 0,
        "explanation": "MTBFは故障と故障のあいだの稼働時間で決まるため、修理時間だけが短くなってもMTBF自体は変わりません。一方で修理時間であるMTTRが縮まることで、全体の稼働率は向上します。"
      },
      {
        "question": "修復して使う設備のMTBFを求めるとき、故障件数で割る時間はどれですか。",
        "choices": [
          "修復作業に費やした時間の合計",
          "故障による停止を除いた稼働時間の合計",
          "休日や計画停止を含む暦時間の合計"
        ],
        "answerIndex": 1,
        "explanation": "MTBFは総稼働時間を故障件数で割った値です。修復時間の合計を修復件数で割るとMTTRになります。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "稼働率",
            "termId": "term-013"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "MTBF（平均故障間隔）",
            "termId": "term-011"
          },
          {
            "label": "MTTR",
            "termId": "term-010"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "OEE（設備総合効率）",
            "termId": "term-047"
          },
          {
            "label": "TPM",
            "termId": "tpm"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "FMEA",
            "termId": "term-074"
          },
          {
            "label": "予防保全",
            "termId": "preventive-maintenance"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-013"
      ],
      "extensions": [
        "term-010",
        "term-074",
        "term-047"
      ]
    }
  }
};
