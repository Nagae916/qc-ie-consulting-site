export default {
  "id": "handling-activity-index",
  "title": "運搬活性示数",
  "href": "/guides/engineer/handling-activity-index",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": [
    "production"
  ],
  "registeredOn": "2026-12-22",
  "number": 220,
  "summary": "運搬活性示数は、工場や倉庫に置かれた荷物が「次の運搬へどれだけ手間なく移せるか」を0から4までの5段階で数値化した指標です。",
  "unified_group": "倉庫・荷役・マテハン",
  "index": {
    "field": "production",
    "theme": "logistics",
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
      "Handling Activity Index"
    ]
  },
  "related": [
    {
      "id": "material-handling",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-033",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "0（床にバラ置き）→1（箱入り）→2（パレット載せ）→3（台車載せ）→4（コンベヤ等で移動中）の5段階で評価し、数値が大きいほど運搬しやすい。",
      "荷物を床へ直置きして毎回積み替えるムダ（活性示数の低下）を可視化でき、パレット化や台車活用の優先箇所がひと目でわかる。",
      "工程全体の平均活性示数を高めることで、荷役の手間と停滞時間を減らせるが、機器投資とのバランス（過剰設備にしないこと）も重要。"
    ],
    "dialogue": {
      "kyu": "運搬活性示数って、とにかく全部4のコンベヤに乗せれば満点で最高なのかキュ？",
      "ai": "全部を4にすると設備費もスペースも膨らみすぎるピヨ！大事なのは床のバラ置き（0）をなくして、まずパレット載せ（2）や台車載せ（3）へ引き上げ、積み替えの手間を減らすことピヨ。"
    },
    "birdEyeTakeaway": "運搬活性示数は荷物の動かしやすさを0〜4で可視化する指標。床へのバラ置きをなくし、パレットや台車で次の工程へつなぐことが改善の第一歩。",
    "certifications": [
      {
        "certId": "biz-career-production"
      },
      {
        "certId": "sme-consultant"
      }
    ]
  },
  "quiz": {
    "question": "運搬活性示数の考え方と現場改善への活かし方として、最も適切なものはどれか？",
    "choices": [
      "床へのバラ置きなど積み替えが多い工程を見つけ、パレットや台車を活用して活性示数を引き上げる",
      "荷物を床へ直接積んでおくと安定するため、すべての保管場所で活性示数を低く保つようにする",
      "投資コストに関係なく、工場内のすべての仕掛品を常時コンベヤ上で動かし続けることを目指す"
    ],
    "explanation": "運搬活性示数は高いほど次の移動へ移しやすい状態を示します。床置き（0）からパレット（2）や台車（3）へ改善し、積み替えのムダを減らすのが基本です。",
    "answerIndex": 0
  }
};
