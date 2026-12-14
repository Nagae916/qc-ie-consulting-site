export default {
  "id": "cross-functional-management",
  "title": "機能別管理",
  "href": "/guides/engineer/cross-functional-management",
  "category": "quality",
  "domainId": "management",
  "registeredOn": "2026-12-07",
  "number": 258,
  "summary": "「設計部・購買部・製造部」といった縦割りの組織だけだと、各部門が自分の成績だけを守ろうとして全体がチグハグになりがち。",
  "unified_group": "TQM・品質経営・ISO",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "qms"
    ],
    "processTags": [
      "plan"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Cross-Functional Management"
    ]
  },
  "related": [
    {
      "id": "term-255",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "hoshin-kanri",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "term-078",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "quality-assurance-system",
      "role": "next",
      "reason": "発展"
    }
  ],
  "platform": {
    "term": "機能別管理",
    "english": "Cross-Functional Management",
    "formalDefinition": "品質・原価・納期（QCD）や安全・環境といった企業横断的な経営機能について、営業・設計・購買・製造などの縦割り部門の壁を越えて全体最適を図る管理体制。縦の「部門別管理」と横の「機能別管理」を織り交ぜてTQMを支える。",
    "definitionSource": "JIS Q 9023（方針管理の指針）・品質管理検定（QC検定）公式テキストのTQM推進体制に基づく。",
    "plainSummary": "「設計部・購買部・製造部」といった縦割りの組織だけだと、各部門が自分の成績だけを守ろうとして全体がチグハグになりがち。そこに「品質委員会」「原価委員会」のような横串を通して、会社全体のQCDを揃える仕組みです。",
    "certifications": [
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "cross-functional-management-concept",
      "lead": "機能別管理"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "TQM（総合的品質管理）",
            "href": "/guides/engineer/tqm"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "方針管理",
            "href": "/guides/engineer/hoshin-kanri"
          },
          {
            "label": "原価管理",
            "href": "/guides/engineer/cost-management"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "品質保証体系図",
            "href": "/guides/engineer/quality-assurance-system"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「各部門が頑張れば会社全体も良くなる」の落とし穴",
        "cueQuestion": "購買部は一番安い材料を買ってきて、製造部は一番速く作れば、それぞれ目標達成だから会社全体もハッピーだよね？",
        "aiAnswer": "それが縦割り組織の罠（部分最適）だよ！購買部が安く仕入れた粗悪な材料のせいで、製造部で不良が激増したり市場クレームが出たりすれば、会社全体では大赤字になる。だから『品質』や『原価』という横串の機能別管理で、部門をまたいだ全体最適を調整するんだ。",
        "questionConclusion": "部分最適の寄せ集めは全体赤字",
        "points": [
          "部門別管理だけでは「自部門のKPIさえ良ければよい」という部分最適や部門間の押し付け合いが起きやすい。",
          "機能別管理は、品質（Q）・原価（C）・納期（D）などの重要機能を部門横断で調整し、全社最適を実現する。"
        ],
        "questionFigure": {
          "asset": "cross-functional-management-q1",
          "alt": "みんな自分の目標クリア！"
        },
        "answerFigure": {
          "asset": "cross-functional-management-a1",
          "alt": "横串でトータル最適を調整！　縦割りの部分最適を横串で解消"
        }
      },
      {
        "perspective": "視点2：「機能別委員会が現場に直接命令する」のはNG",
        "cueQuestion": "じゃあ、品質機能委員会が各工場の作業者に直接『明日からこうしろ！』って命令を出せば、いちばん早いんじゃない？",
        "aiAnswer": "指揮命令系統が一本でないと現場は動けないよ。機能別管理（委員会）の役割は、全社の基準・ルール作りと部門間の調整・レビューまで。実際の実行指示は、必ず各部門長を通した縦のライン（部門別管理）から下ろすのが鉄則なんだ。",
        "questionConclusion": "二重命令は現場を混乱させる",
        "points": [
          "機能別管理は部門別管理に取って代わるものではなく、両輪（縦糸と横糸）として補完し合う関係にある。",
          "機能別委員会は全社ルール策定と横断調整を担い、現場への指揮命令と日常実行は部門別ラインが一元的に担う。"
        ],
        "questionFigure": {
          "asset": "cross-functional-management-q2",
          "alt": "どっちの指示を聞けばいいの！？"
        },
        "answerFigure": {
          "asset": "cross-functional-management-a2",
          "alt": "横でルールを決め、縦で実行！　横は調整・基準、縦は指揮・実行"
        }
      }
    ],
    "quizzes": [
      {
        "question": "機能別管理を導入する最大の狙いとして、最も適切なものはどれか。",
        "choices": [
          "品質・原価・納期などの横断テーマについて、縦割り部門の部分最適を防ぎ全体最適を図る",
          "既存の営業部や製造部といった部門組織をすべて廃止し、全社員を単一の部署へ統合する",
          "各部門の業績評価を切り離し、他部門と一切情報共有せず独立採算で競争させる"
        ],
        "answerIndex": 0,
        "explanation": "機能別管理は、縦割り組織（部門別管理）で生じやすい部分最適や部門間の隙間を、QCDなどの横串機能によって解消し、全社最適を実現する仕組みです。"
      },
      {
        "question": "機能別管理（機能別委員会）と部門別管理の役割分担として、最も適切な運用はどれか。",
        "choices": [
          "機能別委員会が全社の横断ルールや調整方針を決め、現場への実行指示は部門別ラインから行う",
          "機能別委員会が各部門長を通さずに現場作業者へ直接業務命令を出し、部門長は関与しない",
          "機能別委員会は過去のトラブル記録を保管するだけとし、部門間の調整は一切行わない"
        ],
        "answerIndex": 0,
        "explanation": "命令系統の混乱（二重命令）を防ぐため、機能別委員会は横断的な基準策定・調整・進捗評価を担い、実際の実行指揮は縦の部門別ラインで行うのが原則です。"
      }
    ],
    "related": {
      "prerequisites": [
        "term-255"
      ],
      "extensions": [
        "hoshin-kanri",
        "term-078",
        "quality-assurance-system"
      ]
    }
  }
};
