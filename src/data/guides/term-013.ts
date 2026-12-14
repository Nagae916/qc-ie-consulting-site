export default {
  "id": "term-013",
  "featuredOnMap": true,
  "title": "アベイラビリティ",
  "category": "quality",
  "summary": "必要な時間のうち、設備を使える状態にあった時間の割合です。",
  "domainId": "production",
  "secondaryDomains": ["design-qa"],
  "registeredOn": null,
  "href": "/guides/qc/availability",
  "index": {
    "field": "quality",
    "theme": "reliability",
    "secondary": [
      "production",
      "data"
    ],
    "themeTags": [
      "methods",
      "planning"
    ],
    "processTags": [
      "ship",
      "service"
    ],
    "tier": "core100",
    "level": "基礎",
    "aliases": [
      "Availability",
      "可用性",
      "稼働率"
    ]
  },
  "related": [
    {
      "id": "term-011",
      "role": "prerequisite",
      "reason": "故障まで平均何時間動くかを、同じ包装機の記録で読み取ります。"
    },
    {
      "id": "term-010",
      "role": "companion",
      "reason": "故障後の停止時間から、復旧にかかる時間を見積もります。"
    },
    {
      "id": "term-047",
      "role": "next",
      "reason": "設備が使えるかに加え、速度低下や不良も含めて生産の損失を見ます。"
    },
    {
      "id": "term-012",
      "role": "next",
      "reason": "修理せず交換する部品では、初めて壊れるまでの時間を調べます。"
    }
  ],
  "platform": {
    "term": "アベイラビリティ",
    "english": "Availability",
    "formalDefinition": "修理可能な設備やシステムが、ある時点や期間において正常に稼働し、要求された機能を果たせる割合（稼働率）を表す信頼性指標。",
    "definitionSource": "参考：JIS Z 8115（ディペンダビリティ用語）／IEC 60050-192",
    "plainSummary": "「壊れにくさ（MTBF）」と「直しやすさ（MTTR）」のバランスで見る",
    "certifications": [
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "timeline",
      "lead": "稼働時間（MTBF）と修理時間（MTTR）の合計のうち、どれだけの割合で動いているか（MTBF ÷ (MTBF + MTTR)）を表します。",
      "segments": [
        {
          "label": "稼働時間 MTBF",
          "value": 90,
          "kind": "run"
        },
        {
          "label": "修理時間 MTTR",
          "value": 10,
          "kind": "repair"
        }
      ],
      "unit": "h",
      "formula": "アベイラビリティ ＝ 90h ÷ 100h ＝ 90%"
    },
    "comparison": [
      [
        "MTTF（平均故障時間）",
        "非修理・交換",
        "稼働開始から故障までの平均時間",
        "時間",
        "/guides/qc/mttf"
      ],
      [
        "MTBF（平均故障間隔）",
        "修理あり",
        "故障から次の故障までの平均間隔",
        "時間",
        "/guides/qc/mtbf"
      ],
      [
        "MTTR（平均修復時間）",
        "修理あり",
        "故障発生から復旧までの平均時間",
        "時間",
        "/guides/qc/mttr"
      ],
      [
        "アベイラビリティ",
        "修理あり（総合）",
        "全体時間のうち正常に稼働できる割合",
        "%",
        "/guides/qc/availability"
      ]
    ],
    "dialogue": [
      {
        "perspective": "視点1：アベイラビリティ99%と算出された設備でも、現場ではどんな落とし穴に気をつけるべきだろうか？",
        "cueQuestion": "アベイラビリティ99%なら、100時間の運転中に1時間しか止まらない計算だキュ！\nそれならほぼ止まらない安心な設備って考えていいキュ？",
        "aiAnswer": "数字だけ見ると安心しがちだけど、同じ99%でも「止まり方」がまったく違うことがあるピヨ。\n100時間に1回まとめて止まるのと、10時間に1回ずつチョコ停するのとでは、毎回、再立上げの調整や初期不良が発生して良品率も下がってしまうピヨ。\n結果として、設備総合効率（OEE）の低下につながってしまうピヨよ。",
        "questionFigure": {
          "asset": "availability-stops",
          "alt": "100時間のイメージ（稼働99h ＋ 停止1h）。数字上はアベイラビリティ99%"
        },
        "answerFigure": {
          "asset": "availability-restarts",
          "alt": "A：まとめて停止（60分×1回）。B：チョコ停連発（6分×10回）。同じ99%でもチョコ停はOEE低下につながる"
        },
        "answerLink": {
          "label": "設備総合効率（OEE）",
          "href": "/guides/qc/oee"
        },
        "points": [
          "停止の質：アベイラビリティの数字だけでなく、停止回数やチョコ停の頻度も見ているか",
          "総合効率：再立上げロスや初期不良による設備総合効率（OEE）への影響まで捉えているか"
        ]
      },
      {
        "perspective": "視点2：アベイラビリティを高めるには、故障を減らすのと修理を早めるの、どちらが先か？",
        "cueQuestion": "アベイラビリティを上げるなら、とにかく頑丈にして故障間隔（MTBF）を伸ばすのが一番の近道だキュ？",
        "aiAnswer": "実は、故障間隔（MTBF）を2倍にするのと、修理時間（MTTR）を半分にするのでは、アベイラビリティの上がり幅はまったく同じピヨ。\n設備を頑丈にするより、予備部品の配置や異常表示の工夫で修理を半分にする方が、現場では安く早く同じ効果を出せることが多いピヨね。",
        "questionFigure": {
          "asset": "availability-prevention",
          "alt": "現状は90hと10hで90.0%。MTBFを180hに伸ばした案1は94.7%。"
        },
        "answerFigure": {
          "asset": "availability-recovery",
          "alt": "現状 MTBF 90h ＋ MTTR 10h：90.0%。案1 MTBF 180h ＋ MTTR 10h：94.7%。案2 MTBF 90h ＋ MTTR 5h：94.7%。"
        },
        "points": [
          "土俵の比較：MTBFを2倍にする効果と、MTTRを半分にする効果は同じ（94.7%）と理解しているか",
          "着手の順番：大規模な設備改修より先に、予備部品・異常検知・修理手順の見直しを検討しているか"
        ]
      }
    ],
    "quizzes": [
      {
        "question": "MTBFが180時間、MTTRが20時間の設備におけるアベイラビリティ（稼働率）はいくらですか？",
        "choices": [
          "80%",
          "90%",
          "95%"
        ],
        "answerIndex": 1,
        "explanation": "アベイラビリティは「稼働時間 ÷（稼働時間＋修理時間）」で求めます。180 ÷ (180 + 20) = 180 ÷ 200 = 0.90（90%）です。"
      },
      {
        "question": "同じアベイラビリティ99%の設備でも、現場の生産性が大きく低下しやすいのはどのようなケースですか？",
        "choices": [
          "計画保全の時間にまとめて1回だけ点検を行うケース",
          "故障間隔（MTBF）が長く、修理時間（MTTR）も短いケース",
          "短い停止（チョコ停）が何度も発生し、その都度ラインの再調整が必要になるケース"
        ],
        "answerIndex": 2,
        "explanation": "アベイラビリティは時間の割合だけを示す指標のため、停止回数や再立ち上げのロスまでは表せません。現場では「1回の長時間停止」と「頻繁なチョコ停」を区別して管理することが重要です。"
      }
    ],
    "skillTree": {
      "routes": [
        {
          "sources": [
            "term-009"
          ],
          "relation": "非修理・交換",
          "targets": [
            "term-012"
          ]
        },
        {
          "sources": [
            "term-009"
          ],
          "relation": "修理あり",
          "targets": [
            "term-011",
            "term-010"
          ]
        },
        {
          "sources": [
            "term-011",
            "term-010"
          ],
          "relation": "組み合わせ",
          "targets": [
            "term-013"
          ]
        }
      ]
    },
    "simulator": {
      "formulaId": "availability",
      "parameters": [
        {
          "id": "mtbf",
          "label": "平均故障間隔（MTBF）",
          "min": 10,
          "max": 1000,
          "step": 10,
          "initial": 90,
          "unit": "時間"
        },
        {
          "id": "mttr",
          "label": "平均修復時間（MTTR）",
          "min": 1,
          "max": 50,
          "step": 1,
          "initial": 10,
          "unit": "時間"
        }
      ],
      "presets": [
        {
          "label": "現状",
          "mtbf": 90,
          "mttr": 10
        },
        {
          "label": "案1：故障減",
          "mtbf": 180,
          "mttr": 10
        },
        {
          "label": "案2：復旧速",
          "mtbf": 90,
          "mttr": 5
        }
      ],
      "guide": "現状（MTBF 90時間・MTTR 10時間）を基準に、MTBFを2倍にする案とMTTRを半分にする案を比べられます。",
      "note": "※定常状態での平均値です。実際の突発停止を保証するものではありません。"
    },
    "related": {
      "prerequisites": [
        "term-011",
        "term-010"
      ],
      "extensions": [
        "term-047",
        "term-012"
      ]
    }
  },
  "quiz": {
    "question": "包装機の故障は減っていませんが、部品交換の手順を見直し、毎回より早く運転を再開できました。直接改善したのはどれですか。",
    "choices": [
      "故障から復旧までの時間（MTTR）が短くなった",
      "故障まで動く時間（MTBF）が長くなった",
      "設備を使いたい時間が短くなった"
    ],
    "answerIndex": 0,
    "explanation": "短くなったのは停止・修復の時間です。故障までの稼働時間が同じなら、使える時間の割合が増えます。"
  }
};
