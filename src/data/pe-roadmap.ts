export const peSteps = [
  {
    id:"foundation", badge:"STEP 1", title:"基礎固め", scope:"（一次試験対策）", duration:"2〜3ヶ月",
    tasks:[
      { heading: "過去問で出題傾向をつかむ", detail: "まずは過去問を解き、どんな分野が出るかを把握する（※理系全般の「基礎科目」は本サイト対象外のため、公式過去問・市販テキスト等で各自対策）" },
      { heading: "テキスト1冊に知識を集約する", detail: "自分に合ったテキストを1冊決め、学びや気づきを書き溜めて知識を一元化する" },
      { heading: "不明用語を図解で確実に潰す", detail: "適性科目（技術者倫理）と専門科目（経営工学）のわからない用語をTORINOMEで理解する" }
    ],
    terms:[["term-097","技術者倫理"],["term-019","MRP"],["term-045","標準化"],["term-052","QC七つ道具"]],
    guides:["engineer/first-exam-roadmap"], journeys:["d2-2"]
  },
  {
    id:"experience", badge:"STEP 2", title:"業務の棚卸し", scope:"（申込書・経歴整理）", duration:"約1ヶ月",
    tasks:[
      { heading: "一次試験後すぐに着手する", detail: "合否に関わらず早めに動き出し、現在の自分とこれまでの実務経験を様式に沿ってコンパクトに整理する" },
      { heading: "コンピテンシーを体現した経験を選ぶ", detail: "社内外の利害関係者との調整やリーダーシップを発揮した業務を中心に書き出す" },
      { heading: "申請書を二次・口頭の土台として残す", detail: "期限までに確実に申請し、整理した業務経歴は二次筆記の具体例や口頭試験の軸として手元に残しておく" }
    ],
    terms:[["term-097","技術者倫理"],["hoshin-kanri","方針管理"],["term-039","ガバナンス"]],
    guides:["engineer/how-to-study"], journeys:["d4-4"]
  },
  {
    id:"essay", badge:"STEP 3", title:"論述対策", scope:"（二次試験対策）", duration:"約8ヶ月",
    tasks:[
      { heading: "選択Ⅱから実務と用語を結ぶ", detail: "取り組みやすい選択Ⅱ-1・Ⅱ-2から着手し、専門用語を現場の課題・解決策・メリット/デメリットと紐づけて整理する" },
      { heading: "必須Ⅰ・選択Ⅲで骨子と時間内執筆を鍛える", detail: "テーマが広い必須Ⅰ・選択Ⅲへ進み、課題抽出→解決策→リスク・波及効果の骨子を作って書き切る演習を積む" },
      { heading: "自分で骨子を書いてから復元論文と見比べる", detail: "自力で骨子・答案を作成したあとに下部の復元論文レビューと照合し、構成の甘さや論点の抜けを直す" }
    ],
    terms:[["term-074","FMEA"],["term-077","VE/VA"],["term-087","BCP"],["term-055","実験計画法"]],
    guides:["engineer/answer-structure-guide","engineer/practice","engineer/2026-ii-2-2-answer-review"], journeys:["d3-2"]
  },
  {
    id:"interview", badge:"STEP 4", title:"口頭試験対策", scope:"", duration:"1〜2ヶ月",
    tasks:[
      { heading: "筆記直後に「復元論文」を必ず残す", detail: "試験直後の記憶が鮮明なうちに復元論文を作成し、口頭試験の想定質問の軸を確保する" },
      { heading: "コンピテンシーと技術者倫理を再確認する", detail: "筆記合格発表後、自身の業務経歴を技術士コンピテンシーの視点で簡潔に語れるよう深掘りする" },
      { heading: "模擬面接で受け答えを仕上げる", detail: "対策講座や模擬面接を必ず受け、第三者からのフィードバックで説明の抜け漏れを潰す" }
    ],
    terms:[["term-097","技術者倫理"],["term-039","ガバナンス"],["term-067","CSR"]],
    guides:[], journeys:["d7-4","d4-5"]
  }
] as const;
