export default {
  "id": "term-044",
  "title": "是正処置・予防処置",
  "category": "quality",
  "summary": "是正処置はすでに発生した不適合の根本原因を取り除いて再発を防ぐ活動、予防処置はまだ起きていない潜在的な不適合の原因を取り除いて未然に防ぐ活動を指します。",
  "domainId": "design-qa",
  "secondaryDomains": [
    "management"
  ],
  "registeredOn": null,
  "href": "/guides/qc/corrective-preventive-action",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "qms",
      "risk"
    ],
    "processTags": [
      "design",
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "Corrective Action & Preventive Action"
    ]
  },
  "related": [
    {
      "id": "term-015",
      "role": "companion",
      "reason": "起きた不適合への再発防止と、まだ起きていない原因への予防を見分けられます。"
    },
    {
      "id": "term-040",
      "role": "companion",
      "reason": "監査で拾った不適合と、他の工程にも起こり得る問題を分けて扱えます。"
    },
    {
      "id": "term-037",
      "role": "companion",
      "reason": "原因分析、横展開、効果確認を品質管理の全体に組み込む見方が分かります。"
    }
  ],
  "quiz": {
    "question": "不適合対応における「修正」「是正処置」「予防処置」の区別として、最も適切なものはどれか？",
    "choices": [
      "修正は発生した不適合の除去、是正処置は再発防止のための原因除去、予防処置は未発生の潜在原因の除去である",
      "修正と是正処置は同じ意味であり、不良品を選別して廃棄すればどちらも完了する",
      "予防処置は重大な市場クレームが発生した後にのみ実施する事後対応である"
    ],
    "explanation": "修正（応急処置）・是正処置（再発防止）・予防処置（未然防止）を明確に分けて運用することが品質マネジメントの基本です。",
    "answerIndex": 0
  },
  "body": {
    "practicalPoints": [
      "不良品の選別や手直しなどの「修正（応急処置）」と混同しやすく、原因を絶つ「是正処置」まで踏み込まないと再発を繰り返す。",
      "是正処置ではなぜなぜ分析等で真因を特定し、標準書や治具・ポカヨケへ歯止めを組み込んだうえで有効性を確認する。",
      "予防処置は他工程・類似製品への水平展開やFMEA、ISO 9001のリスクベース思考と結びつけて運用すると実効性が高まる。"
    ],
    "dialogue": {
      "kyu": "不良品をすぐ良品と交換してお客さんに謝ったら、それで是正処置は完了したことになるキュ？",
      "ai": "不良品の交換は応急処置の「修正」ピヨ。なぜ不良が起きたのか根本原因を潰して二度と起きなくするのが是正処置、まだ起きていない類似リスクを先回りで潰すのが予防処置ピヨ。"
    },
    "birdEyeTakeaway": "修正は目の前の火消し、是正処置は再発防止、予防処置は未然防止であり、3段階の使い分けと有効性確認が要。",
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
        "id": "term-015",
        "role": "prerequisite"
      },
      {
        "id": "five-whys",
        "role": "companion"
      },
      {
        "id": "term-043",
        "role": "companion"
      },
      {
        "id": "qc-story",
        "role": "next"
      }
    ]
  }
};
