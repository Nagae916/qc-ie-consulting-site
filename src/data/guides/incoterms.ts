export default {
  "id": "incoterms",
  "title": "インコタームズ（FOB・CIF等）",
  "href": "/guides/engineer/incoterms",
  "category": "production",
  "domainId": "logistics",
  "secondaryDomains": [],
  "registeredOn": "2026-12-27",
  "number": 238,
  "summary": "インコタームズは、国際商業会議所（ICC）が定める貿易取引条件の国際ルールであり、売主と買主の間で輸送費・保険料・通関手続き・貨物の滅失リスクをどこで引き継ぐかを明確にします。",
  "unified_group": "輸配送・物流DX・2024年問題",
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
      "Incoterms"
    ]
  },
  "related": [
    {
      "id": "global-sourcing",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "term-023",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-088",
      "role": "companion",
      "reason": "あわせて覚える"
    }
  ],
  "body": {
    "practicalPoints": [
      "EXW（工場渡）は買主負担が最大、DDP（仕向地持込渡・関税込）は売主負担が最大というように、11規則で責任範囲が段階的に定義される。",
      "海上輸送の定番であるFOB（本船渡）は船積み時点で費用と危険が移転し、CIF（運賃保険料込）は売主が運賃・保険を手配しつつ危険は船積み時点で移転する点に注意が必要。",
      "コンテナ輸送など複合輸送では、FOB/CIFではなくFCA・CIPなどの全輸送モード対応規則を使うのが国際標準に沿っている。"
    ],
    "dialogue": {
      "kyu": "海外から部品を買うとき、CIF条件なら日本の港に着くまで全部売り手の責任だから安心だキュ？",
      "ai": "そこが要注意ポイントピヨ！CIFは売り手が運賃と保険料を払ってくれるけど、輸送中のトラブルの危険負担自体は輸出港で船に積んだ時点で買い手に移る仕組みになっているピヨ。"
    },
    "birdEyeTakeaway": "インコタームズは国際調達・輸出における費用負担と危険移転の分岐点を共通言語化し、貿易トラブルを防ぐ標準ルール。",
    "certifications": [
      {
        "certId": "sme-consultant"
      }
    ]
  },
  "quiz": {
    "question": "貿易条件を定めるインコタームズの役割と特徴として、最も適切なものはどれか？",
    "choices": [
      "売主と買主の間で、輸送費や通関手続きの費用負担と貨物の危険移転の分岐点を明確にする",
      "すべての国の関税率と為替レートを一律に固定するための国際条約である",
      "国内のトラック配送のみに適用され、海上輸送や航空輸送には使用できない"
    ],
    "explanation": "インコタームズは国際商業会議所（ICC）が定める貿易条件で、費用負担・手配責任・危険移転の分岐点を規定します。",
    "answerIndex": 0
  }
};
