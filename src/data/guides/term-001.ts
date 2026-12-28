export default {
  "id": "term-001",
  "title": "顧客要求",
  "featuredOnMap": true,
  "category": "quality",
  "summary": "顧客要求は、製品やサービスを利用する顧客が明示的または暗黙的に期待している機能・性能・安全性・納期・コストなどの条件を総称したもので、品質規格や設計仕様の出発点になります。",
  "domainId": "customer-service",
  "registeredOn": null,
  "href": "/guides/engineer/customer-requirements",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "plan",
      "design"
    ],
    "tier": "extended",
    "level": "入門",
    "aliases": [
      "Customer Requirements"
    ]
  },
  "related": [
    {
      "id": "term-002",
      "role": "companion",
      "reason": "顧客が困る場面から、製品に求める品質を使い手の言葉に整理できます。"
    },
    {
      "id": "term-004",
      "role": "companion",
      "reason": "聞き取った要望を、品質表で測れる特性へつなげられます。"
    },
    {
      "id": "term-005",
      "role": "companion",
      "reason": "要望と、その要望に応えたかを確かめる測定項目の違いが分かります。"
    }
  ],
  "quiz": {
    "question": "製品開発の初期段階で顧客要求を整理する際のアプローチとして、最も適切なものはどれか？",
    "choices": [
      "契約書や仕様書に明記された条件に加え、使用環境から想定される暗黙の期待も確認して整理する",
      "顧客の言葉は主観的で扱いにくいため、設計部門の都合だけで社内規格を先に確定させる",
      "クレームが発生してから初めて顧客の期待を確認し、量産後に仕様を書き換える"
    ],
    "explanation": "顧客要求には明示的要求と暗黙的要求の両方が含まれるため、設計着手前に使用環境や期待値を多面的に確認することが重要です。",
    "answerIndex": 0
  },
  "secondaryDomains": [
    "design-qa"
  ],
  "body": {
    "practicalPoints": [
      "契約書や仕様書に書かれた「明示的要求」だけでなく、使えば当然満たされているはずと期待される「暗黙的要求」まで漏れなく拾い上げる。",
      "顧客の生の言葉（VOC）は曖昧な表現が多いため、利用環境や使用条件を確認して検証可能な条件へ落とし込む。",
      "法令・業界基準・社内制約と突き合わせ、実現の優先順位と合意範囲を設計着手前に明確化することで後工程の手戻りを防ぐ。"
    ],
    "dialogue": {
      "kyu": "お客さんが仕様書に書いたことだけ守っていれば、顧客要求は全部満たしたことになるキュ？",
      "ai": "仕様書に書かれた条件だけでは足りないことが多いピヨ。安全に使えることや壊れにくさのような暗黙の期待までくみ取って初めて、顧客要求を正しく捉えたと言えるピヨ。"
    },
    "birdEyeTakeaway": "顧客要求は明示的な仕様と暗黙の期待の両面から捉え、設計や品質規格へ翻訳する最初の起点。",
    "certifications": [
      {
        "certId": "qc-kentei"
      },
      {
        "certId": "pe-ie"
      }
    ],
    "skillTree": [
      {
        "id": "voc",
        "role": "prerequisite"
      },
      {
        "id": "term-002",
        "role": "companion"
      },
      {
        "id": "term-003",
        "role": "companion"
      },
      {
        "id": "term-004",
        "role": "next"
      }
    ]
  }
};
