export default {
  "id": "loss-function",
  "title": "品質損失関数",
  "href": "/guides/qc/loss-function",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [],
  "registeredOn": "2026-12-26",
  "number": 129,
  "summary": "品質損失関数は、製品特性が目標値からズレたときに社会全体へ生じる経済的損失を、ズレの二乗に比例する放物線（二次関数）で定量化する品質工学の基本概念です。",
  "unified_group": "品質工学（タグチメソッド）",
  "index": {
    "field": "quality",
    "theme": "process",
    "secondary": [],
    "themeTags": [
      "qms",
      "methods"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "level": "応用",
    "tier": "extended",
    "aliases": [
      "Quality Loss Function"
    ]
  },
  "related": [
    {
      "id": "term-076",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "sn-ratio",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "tolerance-design",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-054",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "従来の「規格内なら一律ゼロ点（合格）、規格外だけ損失」という階段状の考え方ではなく、規格内であっても目標値から離れるほど損失が増えると捉える。",
      "目標値付近へばらつきを小さく集める改善ほど、手直し・クレーム・劣化によるトータル損失を劇的に減らせる。",
      "工程のばらつき改善投資と、市場での品質損失低減額を同じ「金額（円）」の土俵で比較し、合理的な投資判断ができる。"
    ],
    "dialogue": {
      "kyu": "規格の上限と下限の中にさえ収まっていれば、端っこギリギリの製品でもど真ん中と品質は同じだよねキュ？",
      "ai": "品質損失関数の考え方では違うピヨ！規格の端っこギリギリは少し劣化すればすぐ不具合になるから、目標値のど真ん中にピタリと揃っている製品より社会的な損失が大きいピヨ。ばらつき縮小の価値を金額で示せるのが強みピヨ！"
    },
    "birdEyeTakeaway": "品質損失関数は「規格内ならOK」の発想を超え、目標値からのズレによる損失を金額換算してばらつき縮小の価値を示す。",
    "certifications": [
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "タグチメソッド（品質工学）における「品質損失関数」の基本的な考え方として、最も適切なものはどれか？",
    "choices": [
      "規格範囲内に収まっていても、目標値からズレるほどそのズレの二乗に比例して品質損失は大きくなる",
      "規格の上限と下限の内側にあれば、目標値からどれだけ離れていても品質損失は完全にゼロである",
      "品質損失は製造工場の廃棄コストだけを指し、出荷後に顧客が被る不利益は含めない"
    ],
    "explanation": "品質損失関数は目標値からの偏差の二乗に比例して損失が増える二次曲線で表し、ばらつき低減の経済価値を定量化します。",
    "answerIndex": 0
  }
};
