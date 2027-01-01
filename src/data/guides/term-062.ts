export default {
  "id": "term-062",
  "title": "デジタルツイン",
  "category": "data",
  "summary": "デジタルツインを、仮想空間で工程・設備・物流を評価するDX手法として整理します。",
  "domainId": "data",
  "registeredOn": null,
  "href": "/guides/engineer/digital-twin",
  "index": {
    "field": "data",
    "theme": "systems",
    "secondary": [
      "production"
    ],
    "themeTags": [
      "digital",
      "planning",
      "methods"
    ],
    "processTags": [
      "design",
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "応用",
    "aliases": []
  },
  "related": [
    {
      "id": "term-053",
      "role": "companion",
      "reason": "関係図で整理した工程の仮説を、仮想モデルで調べるときの手掛かりになります。"
    },
    {
      "id": "term-058",
      "role": "companion",
      "reason": "現場で集めた実績があると、仮想モデルを設備の挙動と照合できます。"
    },
    {
      "id": "term-100",
      "role": "companion",
      "reason": "仮想モデルで日程変更の影響を確認し、実行できる案を比較できます。"
    },
    {
      "id": "term-056",
      "role": "companion",
      "reason": "仮想モデルを作ることを目的にせず、現場判断や仕事の変更にどう使うか考えられます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "デジタルツインって、工場や製品を3D CGでリアルに再現したシミュレーションのことキュ？",
      "ai": "3Dモデルだけでは『ただのシミュレーション』ピヨ。現実の設備や製品からIoTセンサー等でリアルタイムデータを継続同期し、仮想空間での予測や最適化結果を現実の制御・改善へ戻す双方向性がデジタルツインの本質ピヨ。"
    },
    "birdEyeTakeaway": "デジタルツインは現実空間の製品・工程・工場から取得するリアルタイムデータと仮想モデルを継続同期させ、異常予兆検知・レイアウト検証・最適制御を現実へ還元する技術基盤。",
    "practicalPoints": [
      "いきなり工場全体の完全再現を狙わず、ボトルネック工程のレイアウト検証や重要設備の予知保全など投資対効果が明確な領域から着手する。",
      "仮想モデルと現実の乖離を防ぐため、センサーデータ・稼働ログ・保全履歴を継続的に同期しモデルを校正する運用を設計する。",
      "仮想空間での検証結果をそのまま現場の作業手順・保全計画・設備パラメータ変更へ反映するフィードバック経路を確立する。"
    ]
  },
  "quiz": {
    "question": "デジタルツインで工程の変更案を試す前に必要なことは？",
    "choices": [
      "モデルの表示色だけ統一する",
      "モデルを作った時点で全条件に適用できるとみなす",
      "実績とモデルの結果がどの条件で合うか確認する"
    ],
    "answerIndex": 2,
    "explanation": "実設備との照合をして初めて、仮想上の比較を現場判断に使えます。"
  }
};
