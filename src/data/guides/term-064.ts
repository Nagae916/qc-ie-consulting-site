export default {
  "id": "term-064",
  "title": "KPIマネジメント",
  "featuredOnMap": true,
  "category": "data",
  "summary": "KPIマネジメントを、KGI、CSF、先行・遅行指標、ロジックモデル、レビューの観点から整理します。",
  "domainId": "management",
  "registeredOn": null,
  "href": "/guides/engineer/kpi-management",
  "index": {
    "field": "data",
    "theme": "metrics",
    "secondary": [],
    "themeTags": [
      "economics",
      "methods"
    ],
    "processTags": [
      "plan",
      "ship",
      "service"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "重要業績評価指標",
      "Key Performance Indicator",
      "KPI",
      "KPI管理",
      "ロジックモデル",
      "Logic Model"
    ]
  },
  "related": [
    {
      "id": "term-041",
      "role": "companion",
      "reason": "品質の数字を、目標への進捗と改善行動を結び付ける指標として設計できます。"
    },
    {
      "id": "term-065",
      "role": "companion",
      "reason": "最終目標と、その達成に向けて途中で観察する指標の役割を比べられます。"
    },
    {
      "id": "term-066",
      "role": "companion",
      "reason": "指標を部門ごとに選ぶだけでなく、経営戦略へどうつながるか説明できます。"
    },
    {
      "id": "term-025",
      "role": "companion",
      "reason": "在庫の回転率を改善指標にするとき、納期や欠品の目標も合わせて追えます。"
    }
  ],
  "quiz": {
    "question": "納期遵守を改善するKPIを選ぶとき、重視することは？",
    "choices": [
      "集めやすいが納期と無関係な数であること",
      "目的との関係が明確で、行動後の変化を測れること",
      "値が高く見える定義に毎月変えること"
    ],
    "answerIndex": 1,
    "explanation": "KPIは最終目標へ向かう途中の状態を見て、行動を見直すために使います。"
  },
  "platform": {
    "format": "compact",
    "term": "KPIマネジメント",
    "english": "Key Performance Indicator Management",
    "plainSummary": "KPIマネジメントを、KGI、CSF、先行・遅行指標、ロジックモデル、レビューの観点から整理します。",
    "formalDefinition": "最終的な経営目標である **KGI（重要目標達成指標）** を達成するために、日々の行動やプロセスに直結する中間指標 **KPI（重要業績評価指標）** を因果分解・設計し、継続的に進捗管理と軌道修正を行うマネジメント手法。",
    "definitionComparisons": [
      [
        "押さえる対比",
        "**KGI**＝最終ゴール（結果・遅行指標：売上・利益・顧客満足）／ **KPI**＝ゴールを動かす現場のレバー（プロセス・先行指標：OEE・不良率・リードタイム・商談化率）。"
      ]
    ],
    "certifications": [],
    "diagram": {
      "kind": "illustration",
      "asset": "kpi-management",
      "lead": "KPIツリー",
      "alt": "KGI（経営ゴール・結果・遅行指標）→ 中間ドライバー → 現場の行動KPI（先行指標）"
    },
    "dialogue": [
      {
        "perspective": "視点1：現場・指標設計の目線",
        "cueQuestion": "うちの部署、KPIが30個もあって毎週エクセルに入力するだけで半日終わるキュ……！\nこれってちゃんとしたKPIマネジメントなのかキュ？",
        "aiAnswer": "それは「KPIだらけで何も決められない」典型的な失敗パターンピヨ！\nKはKey（最重要）の意味だから、KGIに直結する**3〜5個程度の先行指標**に絞って、「数字が落ちたらすぐ次の打ち手が変わる」状態にするのが本物のKPIマネジメントピヨ。",
        "points": [
          "結果が出てからしか分からない遅行指標ばかり追うと手遅れになります。現場が今日から行動を変えられる「先行指標（プロセスKPI）」を組み込むのが設計のコツです。"
        ]
      },
      {
        "perspective": "視点2：経営・部門連携の目線",
        "cueQuestion": "でも各部署がそれぞれのKPIを100%達成すれば、会社全体も自然に良くなるんじゃないのかキュ？",
        "aiAnswer": "KPI同士がケンカしていると、全員が頑張るほど会社全体が悪化するピヨ！\nたとえば工場は「稼働率アップ（大ロット）」、物流は「在庫削減（小ロット）」を別々に追うと現場が対立するピヨ。KGIから1本のKPIツリーでつないで、部門間の整合をとるのが経営の腕ピヨ。",
        "points": [
          "KPIは「評価して責めるムチ」ではなく「戦略と現場をつなぐ共通の計器盤」です。数字の達成自体が自己目的化（グッドハートの法則）しないよう定期見直しも欠かせません。"
        ]
      }
    ],
    "practice": [
      "経営方針の現場展開（KPIツリー設計）：利益・顧客満足などのKGIを、品質（不良率・Cpk）・生産性（OEE・段取時間）・納期（リードタイム）へ==因果分解して部門目標を揃える==。",
      "週次・月次レビューの意思決定高速化：ダッシュボード上の重要KPIがしきい値を割った瞬間に==原因分析と是正アクション==を発動するルールを定める。",
      "品質・SCM改善プロジェクトの効果測定：施策前後で==先行KPIと最終KGIの連動性==を追跡し、投資対効果を定量的に検証する。"
    ],
    "quizzes": [
      {
        "question": "組織でKPIマネジメントを機能させるための指標設計として、最も適切な考え方はどれですか。",
        "choices": [
          "最終目標であるKGIと因果関係のある少数の先行指標に絞り、現場の行動変化へ直結させる",
          "抜け漏れを防ぐため、部署ごとに五十個以上の細かな指標を設定して毎日すべてを監視する",
          "一度決めたKPIの数値達成だけを自己目的化し、顧客満足や他部門への悪影響は問わない"
        ],
        "answerIndex": 0,
        "explanation": "KPIマネジメントは指標を増やすことではなく、KGIへ直結する少数の重要指標（特に現場が動かせる先行指標）に絞り、部門間の整合をとって改善行動を促すことが本質です。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "KGI",
            "termId": "term-065"
          },
          {
            "label": "品質KPI",
            "termId": "term-041"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "KPIマネジメント",
            "termId": "term-064"
          },
          {
            "label": "バランススコアカード",
            "termId": "term-066"
          },
          {
            "label": "OEE",
            "termId": "term-047"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "データドリブン",
            "termId": "term-059"
          },
          {
            "label": "品質コスト",
            "termId": "cost-of-quality"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "TQM",
            "termId": "term-255"
          },
          {
            "label": "DX",
            "termId": "term-056"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-065",
        "term-041"
      ],
      "extensions": [
        "term-059",
        "cost-of-quality",
        "term-255",
        "term-056"
      ]
    }
  }
};
