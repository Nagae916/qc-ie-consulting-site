export default {
  "id": "pareto-chart",
  "title": "パレート図",
  "href": "/guides/engineer/pareto-chart",
  "category": "data",
  "domainId": "data",
  "secondaryDomains": ["design-qa"],
  "registeredOn": "2026-12-09",
  "number": 393,
  "summary": "「全部を少しずつ直す」のではなく、「全体の大半を占める上位1〜2個の大ボスから叩く！」ための優先順位グラフ。",
  "unified_group": "記述統計・QC七つ道具",
  "index": {
    "field": "data",
    "theme": "methods",
    "secondary": [],
    "themeTags": [
      "methods"
    ],
    "processTags": [
      "plan"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Pareto Chart"
    ]
  },
  "related": [
    {
      "id": "term-052",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "term-027",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "fishbone-diagram",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "qc-story",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "パレート図",
    "english": "Pareto Chart",
    "formalDefinition": "不良やクレームなどの問題項目を件数や損失金額の大きい順に左から棒グラフで並べ、その累積構成比（%）を折れ線グラフで重ねて表示することで、全体の大半を占める最優先の改善対象（重点項目）を一目で特定するQC七つ道具の代表手法。",
    "definitionSource": "JIS Z 8101・QC検定（2級・3級）・ビジネス・キャリア検定（生産管理オペレーション）に基づく。",
    "plainSummary": "「全部を少しずつ直す」のではなく、「全体の大半を占める上位1〜2個の大ボスから叩く！」ための優先順位グラフ。棒グラフ（多い順）と折れ線グラフ（合計何パーセントか）の合体技で、改善の攻めどころが一発で決まります。",
    "certifications": [
      { "certId": "qc-kentei" },
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "pareto-chart-concept",
      "lead": "パレート図"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "QC七つ道具",
            "termId": "term-052"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "ABC分析",
            "termId": "term-027"
          },
          {
            "label": "特性要因図（フィッシュボーン）",
            "termId": "fishbone-diagram"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "QCストーリー（問題解決型・課題達成型）",
            "termId": "qc-story"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「件数が多い不良」だけを追って「高額な損失」を見逃す罠",
        "cueQuestion": "パレート図はとにかく不良の『発生件数』が多い順に並べて、1位の項目から直せば絶対に一番儲かる改善になるよね？",
        "aiAnswer": "件数が100件でも1件10円で済む軽微な手直しより、たった5件でも1件10万円飛ぶ致命的不良の方が経営ダメージは500倍大きいんだ！だからパレート図は『件数』だけでなく『損失金額』でも描いて見比べるのが経営工学の鉄則だよ。",
        "questionConclusion": "件数と損失額の順位は逆転する",
        "points": [
          "パレート図は「件数ベース」と「損失金額ベース」で優先順位が大きく入れ替わることがあるため、目的に応じて両面から評価する。",
          "項目をまとめる「その他」は、たとえ他の個別項目より合計件数が大きくても、必ずグラフの一番右端に配置するルールがある（大きすぎるときは内訳を再分類する）。"
        ],
        "questionFigure": {
          "asset": "pareto-chart-q1",
          "alt": "件数1位を直したのに赤字が減らない…"
        },
        "answerFigure": {
          "asset": "pareto-chart-a1",
          "alt": "金額ベースで見ると本当の1位が反転！　件数と金額の両面で優先度判定"
        }
      },
      {
        "perspective": "視点2：「棒が全部同じ高さのパレート図」は失敗ではなく重要なヒント",
        "cueQuestion": "不良を原因別にパレート図にしてみたら、どの棒もほとんど同じ高さで折れ線もまっすぐになっちゃった。これじゃ重点が絞れないからパレート図は使えないね…",
        "aiAnswer": "そこで諦めるのはもったいないよ！棒が横並びになるのは『今の分類の切り口（層別）が的外れ』という大事なサインなんだ。不良現象別で差が出ないなら、機械別・時間帯別・材料ロット別・作業者別に切り口を変えて描き直すと、特定の1本がグンと突き抜ける『真の重点』が見つかるよ！",
        "questionConclusion": "横並びは切り口が悪いサイン",
        "points": [
          "パレート図の棒が均等で突出した項目がない場合は、現象別・工程別・機械別・曜日別など「層別の切り口」を変えて再作成することで隠れた重点を発見できる。",
          "対策前後でパレート図を比較する際は、必ず左縦軸（件数・金額）の最大目盛りを対策前と同じスケールに揃えて描くことで、全体の減少効果を正しく可視化できる。"
        ],
        "questionFigure": {
          "asset": "pareto-chart-q2",
          "alt": "全部同じ高さで優先順位がつかないよ…"
        },
        "answerFigure": {
          "asset": "pareto-chart-a2",
          "alt": "切り口を変えれば犯人が飛び出す！　横並びなら層別の軸を変える"
        }
      }
    ],
    "quizzes": [
      {
        "question": "パレート図を作成する際の正しいルールとして、最も適切なものはどれか。",
        "choices": [
          "「その他」の値が一番大きい場合は、必ずグラフの一番左端に配置して最優先対策とする",
          "項目を五十音順に並べて、折れ線グラフは一切描かない",
          "各項目を値の大きい順に左から並べ、「その他」は値が大きくても必ず一番右端に配置する"
        ],
        "answerIndex": 2,
        "explanation": "パレート図は降順に並べるのが原則ですが、「その他」は複数項目の寄せ集めであるため常に最右端に配置します（大きすぎる場合は再分類を検討します）。"
      },
      {
        "question": "不良データをパレート図にまとめたところ、すべての項目の棒がほぼ同じ高さになり重点が絞れなかった。このときの最も有効な次の一手はどれか。",
        "choices": [
          "パレート図の作成自体を諦め、すべての項目に均等に少しずつ予算を配分する",
          "機械別・作業者別・時間帯別など別の切り口（層別）に変えてパレート図を描き直し、差が出る要因を探す",
          "グラフの縦軸を引き伸ばして、わずかな差を大げさに大きく見せる"
        ],
        "answerIndex": 1,
        "explanation": "棒が横並びになるのは現在の分類軸が原因を捉えていないサインです。層別の軸を変えて再集計することで、真の重点項目を特定できます。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-052"
      ],
      "extensions": [
        "term-027",
        "fishbone-diagram",
        "qc-story"
      ]
    },
    "workbench": "pareto-chart",
    "tableHeadings": [
      "評価軸・関連手法",
      "何を基準に並べるか",
      "向いている実務場面",
      "使い分け・注意点"
    ],
    "comparison": [
      [
        "件数ベースのパレート図",
        "発生件数・不良個数の多い順",
        "工程内の頻発トラブル・作業ミス削減",
        "単価差が大きい場合は損失額とズレる恐れ",
        "/guides/engineer/pareto-chart"
      ],
      [
        "金額ベースのパレート図",
        "手直し費・廃棄損失額の大きい順",
        "経営層への報告・投資対効果の判断",
        "件数が少なくても高額な致命的不良を見抜ける",
        "/guides/engineer/pareto-chart"
      ],
      [
        "ABC分析（在庫管理）",
        "年間出庫金額・売上金額の大きい順",
        "在庫の重点管理・発注方式の使い分け",
        "パレート図の考え方を在庫・顧客管理へ応用",
        "/guides/engineer/abc-analysis"
      ],
      [
        "対策前後の比較パレート図",
        "同一縦軸スケールで改善前後を比較",
        "QCストーリーの効果確認フェーズ",
        "縦軸の最大値を揃えないと減少幅が正しく伝わらない",
        "/guides/engineer/pareto-chart"
      ]
    ]
  }
};
