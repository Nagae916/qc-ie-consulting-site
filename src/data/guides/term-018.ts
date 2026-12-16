export default {
  "id": "term-018",
  "title": "BOM",
  "category": "production",
  "summary": "BOMを、部品構成、MRP、原価管理、設計変更、サプライチェーン管理の観点から整理します。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/engineer/bom",
  "index": {
    "field": "production",
    "theme": "planning",
    "secondary": [],
    "themeTags": [
      "planning",
      "digital"
    ],
    "processTags": [
      "design",
      "ship"
    ],
    "tier": "extended",
    "level": "基礎",
    "aliases": [
      "部品表",
      "Bill of Materials"
    ]
  },
  "related": [
    {
      "id": "term-006",
      "role": "companion",
      "reason": "作る台数が決まると、BOMの員数を掛けて部品の総所要量を出せます。"
    },
    {
      "id": "term-019",
      "role": "companion",
      "reason": "製品の親子構成を使って、必要な部品と数量へ計画を展開できます。"
    },
    {
      "id": "term-057",
      "role": "companion",
      "reason": "共通の品目・版・員数を基幹データに持つ理由が分かります。"
    },
    {
      "id": "term-069",
      "role": "companion",
      "reason": "部品表の親子構成と員数の改版を、設計から保守まで追う理由が分かります。"
    }
  ],
  "platform": {
    "format": "compact",
    "term": "BOM（部品表）",
    "english": "Bill of Materials",
    "plainSummary": "BOMを、部品構成、MRP、原価管理、設計変更、サプライチェーン管理の観点から整理します。",
    "formalDefinition": "製品1台を組み立てるために必要なすべての部品・材料・中間品（アセンブリ）の名称、親子関係（階層構造）、必要数量（員数）を体系的にまとめた一覧表（Bill of Materials）。",
    "definitionComparisons": [
      [
        "押さえる分類",
        "設計の機能構成を表す「E-BOM（設計部品表）」と、工場の組立順・購買単位を表す「M-BOM（製造部品表）」。用途別に保守用のS-BOMなどもある。"
      ]
    ],
    "certifications": [],
    "diagram": {
      "kind": "illustration",
      "asset": "bom-tree",
      "lead": "BOM（部品表）",
      "alt": "完成品（×1）→ ユニットA（×1）・ユニットB（×2）→ 部品・材料（員数表示）。E-BOM（設計・機能構造）→変換・連携→ M-BOM（製造・組立順＆購買単位）"
    },
    "dialogue": [
      {
        "perspective": "視点1：設計・製造連携の目線",
        "cueQuestion": "BOMって、要するにエクセルで作った「使う部品の買い物リスト」のことキュ？\n設計図の部品一覧をそのまま工場に渡せば済むんじゃないのかキュ。",
        "aiAnswer": "ただのリストじゃなく「親と子の階層」と「作り方の順番」を持つデータの背骨ピヨ！\n設計が作るE-BOMは機能ごとの構成、工場が使うM-BOMは組み立てる順番や仕入れ単位で構成が違うピヨ。ここをつながないと設計変更が現場に届かず、誤組付けや欠品が起きるピヨ。",
        "points": [
          "E-BOMとM-BOMの変換・同期が取れているかどうかが、ものづくりDXやリードタイム短縮の分かれ目になります。"
        ]
      },
      {
        "perspective": "視点2：生産管理・DXの目線",
        "cueQuestion": "BOMをきちんと整備すると、具体的にどんな仕事がラクになるのかキュ？\nメンテナンスの手間ばかり増えそうな気がするキュ。",
        "aiAnswer": "MRPの部品手配も、原価計算も、不良ロットの追跡も、ぜんぶ正確なBOMがあって初めて自動で回るピヨ！\nBOMの数量や版数が1ヶ所ズレるだけで、欠品・過剰在庫・原価の誤差が連鎖するから、製造業で一番大事なマスターデータなんだピヨ。",
        "points": [
          "システムやERPを入れても成果が出ない現場の多くは、土台となるBOMの精度と変更管理ルールが整っていません。"
        ]
      }
    ],
    "practice": [
      "MRP（資材所要量計画）の部品展開：生産計画の製品数から、==必要な部品数と発注タイミング==を自動計算する土台として使う。",
      "設計変更（ECN/ECO）の影響管理：部品の廃番や仕様変更がどの製品・在庫に影響するかを==逆引き（使用先検索）==で即座に特定する。",
      "原価管理・グリーン調達対応：部品単価や含有化学物質データをBOMへ紐づけ、==標準原価の積み上げや環境規制調査==を効率化する。"
    ],
    "quizzes": [
      {
        "question": "製造業でE-BOMとM-BOMを区別して管理する主な理由として、最も適切なものはどれですか。",
        "choices": [
          "設計時の機能ごとの部品構成と、工場での組立順序や調達単位は必ずしも一致しないため",
          "設計部門と製造部門で別々の部品番号を自由に付けた方が、現場の作業スピードが上がるため",
          "E-BOMは外注部品だけを記録し、M-BOMは自社加工部品だけを記録するルールになっているため"
        ],
        "answerIndex": 0,
        "explanation": "E-BOMは設計上の機能構造、M-BOMは製造ラインでの組立順序や購買単位を基準とするため、目的に応じて構成を変換・連携して管理します。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "標準化",
            "termId": "term-045"
          },
          {
            "label": "変更管理",
            "termId": "term-046"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "BOM（部品表）",
            "termId": "term-018"
          },
          {
            "label": "MRP",
            "termId": "term-019"
          },
          {
            "label": "PLM",
            "termId": "term-069"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "生産計画",
            "termId": "term-006"
          },
          {
            "label": "原価管理",
            "termId": "term-078"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "ERP",
            "termId": "term-057"
          },
          {
            "label": "トレーサビリティ",
            "termId": "term-038"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-045",
        "term-046"
      ],
      "extensions": [
        "term-006",
        "term-078",
        "term-057",
        "term-038"
      ]
    }
  }
};
