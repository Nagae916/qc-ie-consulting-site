export default {
  "id": "safety-risk-assessment",
  "title": "労働安全リスクアセスメント",
  "href": "/guides/engineer/safety-risk-assessment",
  "category": "csr",
  "domainId": "csr",
  "secondaryDomains": ["production"],
  "registeredOn": "2026-12-09",
  "number": 447,
  "summary": "作業前に「どこが危ないか」「もし起きたらどれくらい大けがするか」を点数化して、危険度の高いところから物理的に潰していく安全の予防注射です。",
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
      "Occupational Risk Assessment"
    ]
  },
  "related": [
    {
      "id": "ohs-management",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "inherently-safe-design",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "労働安全リスクアセスメント",
    "english": "Occupational Risk Assessment",
    "formalDefinition": "職場の作業や設備に潜む危険性・有害性（危険源）を事前に洗い出し、災害が起きた場合の「重篤度（けがの重さ）」と「発生可能性（起きやすさ）」の組み合わせからリスクの大きさを見積もり、優先順位をつけてリスク低減措置を実施する予防的安全管理手法。",
    "definitionSource": "労働安全衛生法（第28条の2）・厚生労働省「危険性又は有害性等の調査等に関する指針」・ISO 45001・ビジネス・キャリア検定（生産管理）に基づく。",
    "plainSummary": "事故が起きてから「気をつけよう！」と反省するのではなく、作業前に「どこが危ないか」「もし起きたらどれくらい大けがするか」を点数化して、危険度の高いところから物理的に潰していく安全の予防注射です。",
    "certifications": [
      { "certId": "biz-career-production" },
      { "certId": "pe-ie" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "safety-risk-assessment-concept",
      "lead": "労働安全リスクアセスメント"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "労働安全衛生マネジメント（ISO 45001）",
            "termId": "ohs-management"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "本質安全設計（3ステップメソッド）",
            "termId": "inherently-safe-design"
          },
          {
            "label": "リスクマトリクス（発生確率×影響度）",
            "termId": "risk-matrix"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「『気をつけて作業する』で対策完了」にする落とし穴",
        "cueQuestion": "危険な機械の回転部を洗い出したよ！対策欄に『作業者に注意喚起し、指差呼称を徹底する』って書いておけばリスクアセスメント完了だよね？",
        "aiAnswer": "人間は疲れたり急いだりすれば必ずうっかりミスをする生き物なんだ。リスクアセスメントには厳格な『優先順位』があって、まず①危険源をなくす（本質安全）、次に②カバーやセンサーで物理的に守る（工学的対策）。貼り紙や教育だけに頼るのは一番最後なんだよ。",
        "questionConclusion": "人の注意力頼みは必ず事故が起きる",
        "points": [
          "リスク低減対策には「①本質安全 → ②工学的防護 → ③管理的対策（手順・表示・教育） → ④保護具」という明確な優先順位がある。",
          "現場の「気をつける」「教育する」だけで済ませず、設備や作業方法そのものを変えて物理的にリスクを下げることが重要。"
        ],
        "questionFigure": {
          "asset": "safety-risk-assessment-q1",
          "alt": "貼り紙と注意喚起で対策OK！"
        },
        "answerFigure": {
          "asset": "safety-risk-assessment-a1",
          "alt": "まず物理的に触れない構造へ！　注意喚起より本質安全・防護が先"
        }
      },
      {
        "perspective": "視点2：「一度やってファイルに綴じたら終わり」ではなく変化点で再評価",
        "cueQuestion": "去年みんなで頑張ってリスクアセスメント一覧表を作ってファイリングしたから、もう今後はずっとそのままで大丈夫だよね？",
        "aiAnswer": "一番事故が起きやすいのは『変化点』なんだ！新しい設備の導入、原材料や作業手順の変更、新人の配属、ヒヤリハットの発生——こうした変化があるたびにリスクアセスメントをやり直す（事前評価する）からこそ、未知の災害を防げるんだよ。",
        "questionConclusion": "変化点に新しい危険が潜む",
        "points": [
          "労働災害は、設備導入・レイアウト変更・原材料変更・非定常作業（修理や清掃）などの「変化点」で発生しやすい。",
          "リスクアセスメントは年1回の書類作業ではなく、変更管理や日常のヒヤリハットと連動させて継続的に更新する仕組み。"
        ],
        "questionFigure": {
          "asset": "safety-risk-assessment-q2",
          "alt": "去年やったからもう安心！"
        },
        "answerFigure": {
          "asset": "safety-risk-assessment-a2",
          "alt": "設備・手順を変える前に必ず再評価！　変化点ごとの事前評価が命を守る"
        }
      }
    ],
    "quizzes": [
      {
        "question": "労働安全リスクアセスメントで特定した危険源に対する「リスク低減措置の優先順位」として、最も適切なものはどれか。",
        "choices": [
          "危険源そのものの除去・代替（本質安全）を最優先し、次に安全防護などの工学的対策、その後に手順・教育や保護具を検討する",
          "コストのかからない注意喚起ポスターの掲示と精神論の徹底を最優先し、設備対策は一切行わない",
          "まず全員に高価な保護具を配ることを最優先とし、危険な機械の構造は見直さない"
        ],
        "answerIndex": 0,
        "explanation": "人間はミスをする前提に立ち、本質安全設計→工学的防護→管理的対策→個人用保護具の順で、より確実性の高い対策を優先するのが国際・国内指針の原則です。"
      },
      {
        "question": "労働安全リスクアセスメントを実施・見直しすべきタイミングとして、最も適切なものはどれか。",
        "choices": [
          "設備の新設・変更、原材料や作業手順の変更を行う前の段階や、ヒヤリハット・災害が発生したとき",
          "重大な労災事故が実際に起きてから初めて1回だけ実施する",
          "工場の設立時に一度作成すれば、その後は設備が変わっても見直す必要はない"
        ],
        "answerIndex": 0,
        "explanation": "事故を未然に防ぐため、設備・手順・材料などの変化点が生じた際に「導入・変更前」に事前評価を行い、継続的に見直すことが不可欠です。"
      }
    ],
    "related": {
      "prerequisites": [
        "ohs-management"
      ],
      "extensions": [
        "inherently-safe-design"
      ]
    },
    "workbench": "safety-risk-assessment",
    "tableHeadings": [
      "対策の優先順位",
      "対策区分",
      "具体例",
      "リスク低減の確実性"
    ],
    "comparison": [
      [
        "第1優先",
        "本質安全設計（危険源の除去・代替）",
        "鋭利な角をなくす、有害薬品を無害品へ変更、低速・低圧化",
        "最も高い（ミスしても事故にならない）",
        "/guides/engineer/inherently-safe-design"
      ],
      [
        "第2優先",
        "工学的対策（安全防護・インターロック）",
        "安全柵・光線式安全装置・カバーを開けると即停止する機構",
        "高い（物理的に接触を遮断）",
        null
      ],
      [
        "第3優先",
        "管理的対策（手順・表示・教育・KYT）",
        "危険表示、作業手順書、立入禁止ライン、安全教育",
        "中程度（人のうっかりに依存）",
        "/guides/engineer/kyt"
      ],
      [
        "第4優先",
        "個人用保護具（PPE）の着用",
        "保護メガネ、安全靴、防塵マスク、耳栓",
        "最後の砦（付け忘れリスクあり）",
        null
      ]
    ]
  }
};
