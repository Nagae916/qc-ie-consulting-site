export const peSteps = [
  {
    id:"foundation", badge:"STEP 1", title:"土台固め", duration:"1〜2ヶ月",
    tasks:["試験区分（一次・二次筆記・口頭）と出題範囲の全体像を把握する","7領域の基本用語・経営工学の枠組みをマップで整理する","過去問を3〜5年分眺め、頻出テーマと出題傾向をつかむ"],
    terms:[["term-019","MRP"],["term-045","標準化"],["term-099","線形計画法"],["term-052","QC七つ道具"]],
    guides:["engineer/first-exam-roadmap"], journeys:["d2-2"]
  },
  {
    id:"written", badge:"STEP 2", title:"必須・選択Ⅱ対策", duration:"2〜4ヶ月",
    tasks:["選択科目（生産・物流／サービスマネジメント等）の頻出論点を整理する","課題抽出・解決策・リスク管理の「記述の型（骨子）」を作る","過去問の復元答案レビューを参考に、答案構成を繰り返し練習する"],
    terms:[["term-074","FMEA"],["term-020","SCM"],["term-077","VE/VA"],["term-064","KPI"]],
    guides:["engineer/answer-structure-guide","engineer/2026-ii-2-2-answer-review"], journeys:["d3-2"]
  },
  {
    id:"essay", badge:"STEP 3", title:"選択Ⅲ・論文演習", duration:"2〜3ヶ月",
    tasks:["現場課題を品質・コスト・納期・安全・環境など多角的に分析する","解決策のトレードオフとリスク対策まで一貫した論文構成を鍛える","制限時間内に実戦形式で書き切る演習を積む"],
    terms:[["term-087","BCP"],["hoshin-kanri","方針管理"],["term-055","実験計画法"],["customer-value","顧客価値"]],
    guides:["engineer/practice","engineer/2026-iii-1-answer-review"], journeys:[]
  },
  {
    id:"interview", badge:"GOAL", title:"口頭試問対策", duration:"1〜2ヶ月",
    tasks:["業務経歴票と詳細業務を「技術士コンピテンシー」視点で深掘りする","想定問答集を作成し、結論ファーストで簡潔に話す練習をする","技術者倫理・継続研さん・ガバナンスの基本観点を最終確認する"],
    terms:[["term-097","技術者倫理"],["term-067","CSR"],["term-039","ガバナンス"]],
    guides:[], journeys:["d7-4","d4-5"]
  }
] as const;
