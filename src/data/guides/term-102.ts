export default {
  "id": "term-102",
  "title": "デマンドドリブン",
  "category": "production",
  "summary": "デマンドドリブンを、実需を起点に調達・生産・在庫配置を調整する考え方として整理します。",
  "domainId": "logistics",
  "registeredOn": null,
  "href": "/guides/engineer/demand-driven",
  "index": {
    "field": "production",
    "theme": "supply",
    "secondary": [],
    "themeTags": [
      "logistics",
      "planning"
    ],
    "processTags": [
      "plan",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-022",
      "role": "companion",
      "reason": "実需が補充や仕上げを引き起こす場所を、供給の流れで確認できます。"
    },
    {
      "id": "term-024",
      "role": "companion",
      "reason": "実需を見て補充する場合も、需要のばらつきや調達時間に合う在庫が必要です。"
    },
    {
      "id": "term-026",
      "role": "companion",
      "reason": "販売実績から補充した結果を、欠品や注文の充足実績で確かめられます。"
    },
    {
      "id": "term-101",
      "role": "companion",
      "reason": "実需を補充の判断に使うと、上流へ伝わる発注の振れをどう抑えられるか考えられます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "デマンドドリブンって、結局はAIで需要予測を完璧に当てる手法のことキュ？",
      "ai": "実は逆の発想に近いピヨ。長期予測の誤差に振り回されるのではなく、戦略的な在庫バッファを要所に置いて実需の消費に連動して補充を回すことで、変動を吸収しながら流れを守る考え方ピヨ。"
    },
    "birdEyeTakeaway": "デマンドドリブン（DDMRP等）は不確実な長期予測への過度な依存を避け、戦略的バッファと実需シグナルによってブルウィップ効果を抑えつつ安定供給を図る運営方式。",
    "practicalPoints": [
      "全品目に一律で在庫を持つのではなく、リードタイム短縮と変動吸収の効果が高い要所（デカップリング点）にバッファを配置する。",
      "バッファ残量を緑・黄・赤のゾーンで可視化し、優先度の高い補充オーダーから現場が一目で判断できるようにする。",
      "季節性やプロモーションなど既知の需要変化には動的調整係数を適用し、バッファ水準を柔軟に追随させる。"
    ]
  },
  "quiz": {
    "question": "実需を基に補充するデマンドドリブンの例はどれですか。",
    "choices": [
      "販売や消費の実績を見て補充を調整する",
      "予測を作った後は販売実績を見ない",
      "欠品時も前月の予定数量を変えない"
    ],
    "answerIndex": 0,
    "explanation": "需要の実績を計画に返し、予測だけで補充し続ける場合と区別します。"
  }
};
