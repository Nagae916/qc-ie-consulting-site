export default {
  "id": "sn-ratio",
  "title": "SN比",
  "href": "/guides/qc/sn-ratio",
  "category": "quality",
  "domainId": "design-qa",
  "secondaryDomains": [
    "data"
  ],
  "registeredOn": "2026-12-26",
  "number": 128,
  "summary": "SN比（信号対雑音比）は、品質工学において製品や工程の「狙った機能の強さ（シグナル）」と「ばらつきや誤差の大きさ（ノイズ）」の比率をデシベル単位で表し、安定性を評価する指標です。",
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
      "Signal-to-Noise Ratio"
    ]
  },
  "related": [
    {
      "id": "term-076",
      "role": "prerequisite",
      "reason": "前提・基礎"
    },
    {
      "id": "robust-design",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "loss-function",
      "role": "companion",
      "reason": "あわせて覚える"
    },
    {
      "id": "term-055",
      "role": "next",
      "reason": "次のステップ"
    }
  ],
  "body": {
    "practicalPoints": [
      "SN比が大きいほど、環境変化や使用条件の揺らぎに対して機能が安定している（ロバスト性が高い）ことを意味する。",
      "静特性では望目特性（狙い値がある）・望小特性（小さいほど良い）・望大特性（大きいほど良い）で定義を使い分ける。",
      "2段階設計では、まずSN比を最大にしてばらつきを抑えた後に、感度調整因子で目標値へピタリと合わせる。"
    ],
    "dialogue": {
      "kyu": "平均値が目標にピッタリ合っていれば、ばらつきが少し大きくてもいい設計じゃないのキュ？",
      "ai": "平均を合わせるだけなら後から調整できることが多いけど、ばらつきは後から直しにくいピヨ！まずSN比を高めて『ばらつきにくい体質』を作ってから目標値へ合わせる2段階設計が品質工学の王道ピヨ。"
    },
    "birdEyeTakeaway": "SN比はノイズに対する機能の安定性を測る物差しであり、まずSN比でばらつきを抑えてから目標値へ合わせる2段階設計に使う。",
    "certifications": [
      {
        "certId": "qc-kentei"
      }
    ]
  },
  "quiz": {
    "question": "品質工学の2段階設計におけるSN比の位置づけとして、最も適切なものはどれか？",
    "choices": [
      "まずSN比が大きくなる条件を選んでばらつきを抑え、その後に感度調整で平均値を目標値へ合わせる",
      "SN比は小さいほど優秀なため、ノイズが大きくなる設計条件を優先して選ぶ",
      "SN比は平均値だけを表す指標であり、ばらつきの大きさは一切反映しない"
    ],
    "explanation": "SN比が大きいほどノイズに強く安定しており、2段階設計ではSN比の最大化を最優先し、次に平均値を目標へ調整します。",
    "answerIndex": 0
  }
};
