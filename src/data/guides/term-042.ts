export default {
  "id": "term-042",
  "title": "プロセスアプローチ",
  "category": "quality",
  "summary": "プロセスアプローチを、部門横断の業務管理、QMS、KPI、継続的改善の観点から整理します。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/engineer/process-approach",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "qms",
      "planning"
    ],
    "processTags": [
      "plan",
      "design",
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": []
  },
  "related": [
    {
      "id": "term-056",
      "role": "companion",
      "reason": "部署をまたぐ仕事のつながりを先に理解すると、デジタル化で変えるべき受け渡しが分かります。"
    },
    {
      "id": "term-059",
      "role": "companion",
      "reason": "プロセスの入力と結果を記録し、どこを改善するかデータで選べます。"
    },
    {
      "id": "term-063",
      "role": "companion",
      "reason": "業務の流れと例外を整理してから、繰り返しの作業だけを自動化できます。"
    },
    {
      "id": "term-045",
      "role": "companion",
      "reason": "前後の仕事の受け渡しを決め、異常時の対応まで共通の手順にできます。"
    }
  ],
  "supplement": {
    "dialogue": {
      "kyu": "各部署がそれぞれ自分の仕事を頑張っていれば、会社全体の品質も自然によくなるキュ？",
      "ai": "部署ごとの部分最適だけでは、部門間の受け渡しで手戻りや抜け漏れが起きやすいピヨ。仕事を『入力→変換→出力』の連鎖として捉え、つながり全体を管理するのがプロセスアプローチピヨ。"
    },
    "birdEyeTakeaway": "プロセスアプローチは業務を部門単位ではなく相互に関連するプロセスの連鎖として設計・管理し、部門間の継ぎ目ロスを防いで一貫した成果を出す考え方。",
    "practicalPoints": [
      "各プロセスのインプット・アウトプット・責任者・管理指標（KPI）をタートル図などで明確に定義する。",
      "前工程のアウトプットが次工程の要求を満たしているか、部門間の受け渡し基準（ゲート条件）を合意する。",
      "個々のプロセスでPDCAを回すだけでなく、プロセス同士の相互作用が全体最適になっているか定期的に見直す。"
    ]
  },
  "quiz": {
    "question": "部署間で仕様の引き渡しが漏れます。プロセスアプローチで見るものは？",
    "choices": [
      "工程ごとの入力と出力、受け渡しの責任",
      "部署名の一覧だけ",
      "最終検査の数字だけ"
    ],
    "answerIndex": 0,
    "explanation": "業務を相互に関係するプロセスとして見れば、受け渡しの欠落に気づけます。"
  }
};
