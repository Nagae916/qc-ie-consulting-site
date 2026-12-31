export default {
  "id": "term-071",
  "title": "BoP",
  "category": "production",
  "summary": "BoPを、製造工程表、工程設計、生産準備、品質作り込みの観点から整理します。",
  "domainId": "production",
  "registeredOn": null,
  "href": "/guides/engineer/bop",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning",
      "digital"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "製造工程表",
      "Bill of Process"
    ]
  },
  "related": [
    {
      "id": "term-069",
      "role": "companion",
      "reason": "図面の改版だけでなく、作業順や工程条件も同じ製品の情報として扱えます。"
    },
    {
      "id": "term-070",
      "role": "companion",
      "reason": "設計意図を、工程の順序や加工・検査条件へ引き渡すところまで見えます。"
    },
    {
      "id": "term-072",
      "role": "companion",
      "reason": "設計を替えたとき、組立順、使う設備、標準作業のどこが変わるか確かめられます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "部品表（BOM）がしっかり作れていれば、BoPまで別に用意する必要はあるキュ？",
      "ai": "BOMは『何を作るか』の部品構成だけど、BoPは『どの工程・設備・治具・作業手順で作るか』の工程設計情報ピヨ。BOMとBoPを紐づけることで、設計変更や工場展開の立ち上げがぐっと速く正確になるピヨ。"
    },
    "birdEyeTakeaway": "BoP（Bill of Process）は製品を製造するための工程順序・使用設備・治具・標準時間・品質チェック項目を体系化した工程表であり、設計（BOM）と製造現場をつなぐ要。",
    "practicalPoints": [
      "M-BOM（製造BOM）とBoPを紐づけ、どの工程でどの部品・治具・作業標準を使うかを一元管理する。",
      "設計変更が発生した際の影響工程・設備変更・検査項目変更をBoP経由で素早く洗い出せるようにする。",
      "マザー工場の標準BoPを整備しておき、海外拠点や別ラインへの水平展開・立ち上げ期間を短縮する。"
    ]
  },
  "quiz": {
    "question": "BOMが製品の部品構成を示すのに対し、BoPが主に示すのは？",
    "choices": [
      "製品の販売先一覧",
      "原料価格の推移",
      "作業の順序、使う設備と工程条件"
    ],
    "answerIndex": 2,
    "explanation": "BoPは何を使うかだけでなく、どのような工程で作るかを記録します。"
  }
};
