export default {
  "id": "industrial-safety-health-act",
  "title": "労働安全衛生法（安衛法）",
  "href": "/guides/engineer/industrial-safety-health-act",
  "category": "csr",
  "domainId": "csr",
  "secondaryDomains": ["production"],
  "summary": "職場で働く人の命と健康を守るため、会社が必ず守らなければならない「安全衛生の最低ルールブック」。",
  "registeredOn": "2026-12-03",
  "number": 443,
  "unified_group": "労働安全衛生・人・働き方",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "risk"
    ],
    "processTags": [
      "plan"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Industrial Safety and Health Act"
    ]
  },
  "related": [
    {
      "id": "ohs-management",
      "role": "prerequisite",
      "reason": "前提"
    }
  ],
  "platform": {
    "term": "労働安全衛生法（安衛法）",
    "english": "Industrial Safety and Health Act",
    "formalDefinition": "職場における労働者の安全と健康を確保し、快適な職場環境の形成を促進することを目的として、安全衛生管理体制の整備、危険・健康障害の防止措置、健康診断やストレスチェック、安全衛生教育などを事業者に義務づける日本の法律。",
    "definitionSource": "労働安全衛生法（昭和47年法律第57号）／厚生労働省",
    "plainSummary": "職場で働く人の命と健康を守るため、会社が必ず守らなければならない「安全衛生の最低ルールブック」。",
    "certifications": [
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "industrial-safety-health-act-concept",
      "lead": "安衛法が定める安全衛生管理体制"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "労働安全衛生マネジメント（ISO 45001）",
            "href": "/guides/engineer/ohs-management"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "労働安全リスクアセスメント（準備中）"
          },
          {
            "label": "作業環境管理（温熱・照明・騒音・化学物質）（準備中）"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "コンプライアンス（法令遵守）（準備中）"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：安衛法は「工場の機械事故」だけを防ぐ法律なのか？",
        "cueQuestion": "労働安全衛生法って、工場のプレス機や建設現場の足場みたいに、ケガをしやすい現場だけの法律キュ？オフィスワークには関係ないキュ？",
        "questionConclusion": "オフィスを含むすべての職場が安衛法の対象",
        "aiAnswer": "名前に入っている「安全」だけでなく「衛生（心と体の健康）」も同じくらい大事な柱ピヨ！\nだからオフィスワークでも、年1回の定期健康診断、常時50人以上の事業場での衛生管理者・産業医の選任、そしてストレスチェックの実施などが法律で義務づけられているピヨね。\n工場のケガ防止だけでなく、過重労働やメンタルヘルス対策まで広くカバーする法律ピヨよ。",
        "points": [
          "全業種に及ぶ衛生義務：健康診断・衛生管理者・産業医・ストレスチェックなど、オフィスを含む幅広い職場に義務がある。",
          "50人ラインの把握：常時50人以上の事業場では、衛生管理者・産業医の選任や衛生委員会・ストレスチェックが必須になる。"
        ],
        "questionFigure": {
          "asset": "industrial-safety-health-act-q1",
          "alt": "デスクワークは対象外？"
        },
        "answerFigure": {
          "asset": "industrial-safety-health-act-a1",
          "alt": "健康診断もストレスチェックも安衛法！　安全（ケガ防止）と衛生（健康・メンタル）の2本柱で全職場を守る"
        }
      },
      {
        "perspective": "視点2：安衛法の基準（法定基準）さえ守っていれば、会社の責任はゼロか？",
        "cueQuestion": "法律で決められた最低基準をちゃんとクリアしていれば、万が一事故が起きても会社に落ち度はないキュ？",
        "questionConclusion": "法定基準は「最低ライン」でありゴールではない",
        "aiAnswer": "安衛法が定めるのは「これだけは絶対に守るべき最低基準」ピヨ。\n会社には労働契約法上の「安全配慮義務」もあり、法律の条文に細かく書いていない危険でも、現場で予見できるリスクを放置して事故が起きれば責任を問われるピヨね。\nだから安衛法を土台にしつつ、ISO 45001のような自主的なリスクアセスメントで一歩先の安全を目指すのが現代の経営管理ピヨよ。",
        "points": [
          "法定基準と自主活動の連携：安衛法は最低限の義務であり、職場の実態に合わせたリスクアセスメントを自主的に上乗せする。",
          "事業者の安全配慮義務：法違反の有無だけでなく、予見可能な危険を防止するための合理的な対策が求められる。"
        ],
        "questionFigure": {
          "asset": "industrial-safety-health-act-q2",
          "alt": "法律を守れば完全免責？"
        },
        "answerFigure": {
          "asset": "industrial-safety-health-act-a2",
          "alt": "法律はスタートライン！　法定基準を土台に、自主的なリスク低減で安全配慮義務を果たす"
        }
      }
    ],
    "quizzes": [
      {
        "question": "労働安全衛生法において、業種を問わず常時50人以上の労働者を使用する事業場に選任が義務づけられているのはどれか？",
        "choices": [
          "衛生管理者と産業医",
          "総括安全衛生管理者と作業主任者",
          "品質保証責任者と内部監査員"
        ],
        "answerIndex": 0,
        "explanation": "常時50人以上の事業場では、業種にかかわらず衛生管理者と産業医の選任、衛生委員会の設置、ストレスチェックの実施が義務づけられています（安全管理者は一定業種で50人以上、総括安全衛生管理者は業種により100人〜1,000人以上）。"
      },
      {
        "question": "労働安全衛生法（安衛法）とISO 45001などの自主的な安全衛生マネジメントの関係として最も適切なものはどれか？",
        "choices": [
          "ISO 45001を取得していれば、安衛法に基づく健康診断などの義務は免除される",
          "安衛法は法的義務としての最低基準であり、その上に自主的なリスク低減の仕組みを重ねて運用する",
          "安衛法は製造業のみを対象とし、ISO 45001はサービス業のみを対象としている"
        ],
        "answerIndex": 1,
        "explanation": "安衛法はすべての事業者が守るべき法的最低基準であり、ISO 45001などの自主的マネジメントシステムで継続的なリスク低減と安全配慮義務の充実を図るのが基本です。"
      }
    ],
    "related": {
      "prerequisites": [
        "ohs-management"
      ],
      "extensions": []
    }
  }
};
