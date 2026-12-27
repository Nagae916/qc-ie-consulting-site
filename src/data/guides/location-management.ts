export default {
  "id": "location-management",
  "title": "固定ロケーションとフリーロケーション",
  "href": "/guides/engineer/location-management",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": [
    "production"
  ],
  "registeredOn": "2026-12-26",
  "number": 223,
  "summary": "固定ロケーションは品目ごとに保管場所を固定する管理方式、フリーロケーションは空いている棚へ柔軟に格納しシステムで保管位置を管理する方式です。",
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
      "Fixed vs Random Location"
    ]
  },
  "related": [
    {
      "id": "term-030",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "picking-methods",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-027",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "固定ロケーションは作業者が場所を覚えやすく紙ベースでも運用できるが、在庫が減っても空きスペースを他品目に使えない。",
      "フリーロケーションは保管効率（スペース活用率）を最大化できるが、WMSやバーコードによる正確な位置管理が前提になる。",
      "出荷頻度の高いA品目は取り出しやすい固定棚、季節品や低頻度品はフリー棚とする併用（ゾーン管理）が現場では多い。"
    ],
    "dialogue": {
      "kyu": "倉庫が狭くなってきたから、今日から全部フリーロケーションに切り替えればスッキリするキュ？",
      "ai": "スペース効率は上がるけど、WMSや棚番管理のルールなしでフリーにすると『どこに置いたか分からない』迷子在庫が起きるピヨ！出荷頻度の高い定番品は固定、波動が大きい品目はフリーと使い分けるのも賢いピヨ。"
    },
    "birdEyeTakeaway": "固定ロケーションは分かりやすさ、フリーロケーションは保管効率に優れ、WMS整備と出荷頻度（ABC）に応じて使い分ける。",
    "certifications": [
      {
        "certId": "biz-career-production"
      }
    ]
  },
  "quiz": {
    "question": "倉庫管理でフリーロケーションを導入する際に不可欠な前提条件として、最も適切なものはどれか？",
    "choices": [
      "WMSやバーコード等で入出庫時の棚番を正確に記録・検索できる情報管理の仕組みを整えること",
      "すべての棚番をベテラン作業者の記憶だけに頼り、システム入力を省略すること",
      "出荷頻度が最も高い主力商品だけを倉庫の一番奥の高所へ毎日移動させること"
    ],
    "explanation": "フリーロケーションは保管場所が毎回変わるため、WMSやロケーションコードによる正確な所在管理が前提です。",
    "answerIndex": 0
  }
};
