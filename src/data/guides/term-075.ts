export default {
  "id": "term-075",
  "title": "FTA",
  "category": "quality",
  "summary": "FTAを、トップ事象から原因を論理展開する故障解析手法として整理します。",
  "domainId": "design-qa",
  "registeredOn": null,
  "href": "/guides/engineer/fta",
  "index": {
    "field": "quality",
    "theme": "requirements",
    "secondary": [],
    "themeTags": [
      "qms",
      "risk"
    ],
    "processTags": [
      "design",
      "service"
    ],
    "tier": "extended",
    "level": "応用",
    "aliases": [
      "故障の木解析"
    ]
  },
  "related": [
    {
      "id": "term-003",
      "role": "companion",
      "reason": "設計で防ぎたい機能喪失を起点に、成立する原因の組み合わせを洗い出せます。"
    },
    {
      "id": "term-073",
      "role": "companion",
      "reason": "設計審査で残った重大な事象について、成立する条件を掘り下げられます。"
    },
    {
      "id": "term-074",
      "role": "companion",
      "reason": "部品の故障から影響を見るFMEAと、結果から原因をたどるFTAを使い分けられます。"
    }
  ],
  "quiz": {
    "question": "FTAで最初に決めるものは？",
    "choices": [
      "分析対象となる望ましくないトップ事象",
      "交換部品の発注順",
      "監査報告書の提出順"
    ],
    "answerIndex": 0,
    "explanation": "トップ事象から、成立する原因の組み合わせを論理的にたどります。"
  },
  "platform": {
    "format": "compact",
    "term": "FTA（故障の木解析）",
    "english": "Fault Tree Analysis",
    "plainSummary": "FTAを、トップ事象から原因を論理展開する故障解析手法として整理します。",
    "formalDefinition": "絶対に起こしてはならない重大トラブル（頂上事象）を起点に、「なぜそれが起きるのか」を論理ゲートで下位の原因（基本事象）へ分解する**トップダウン型**の信頼性・安全解析手法（Fault Tree Analysis）。",
    "definitionComparisons": [
      [
        "押さえる論理ゲート",
        "**ANDゲート**：下の事象が「すべて同時に」起きたときだけ上位が発生する（二重化・安全装置が効いている状態）\n**ORゲート**：下の事象が「どれか1つでも」起きると上位が発生する（単一故障点・弱点になりやすい）"
      ]
    ],
    "certifications": [],
    "diagram": {
      "kind": "illustration",
      "asset": "fta-tree",
      "lead": "トップダウン型フォルトツリー図",
      "alt": "頂上事象「重大停止・安全事故」→ ORゲート（1つで発生＝弱点）と ANDゲート（2つ重なりで発生＝二重化で防御）の論理記号と基本事象を簡潔に対比"
    },
    "dialogue": [
      {
        "perspective": "視点1：安全・信頼性設計の目線",
        "cueQuestion": "FMEAがあるなら、わざわざFTAまでやる必要はないんじゃないのキュ？\nどちらも故障を調べる手法だから、片方だけで足りそうな気がするキュ。",
        "aiAnswer": "FMEAは「部品1個の故障」が得意、FTAは「複数の原因が重なる事故」を暴くのが得意ピヨ！\n重大事故は「センサー故障＋警報見落とし」みたいに複数要因が重なって起きることが多いピヨ。頂上事象からANDとORで遡るトップダウンのFTAなら、複合リスクを漏れなく見抜けるピヨ。",
        "points": [
          "部品から網羅するFMEAと、重大事故から深掘りするFTAは相補関係にあります。重要システムでは両方を併用します。"
        ]
      },
      {
        "perspective": "視点2：改善・対策優先の目線",
        "cueQuestion": "ツリーを描いたあと、どこから優先して対策すればいいのか迷うキュ。\n枝がたくさん分かれていて難しそうキュ。",
        "aiAnswer": "まず狙うべきは、ORゲートで直結している「1個壊れたら即アウトの弱点」ピヨ！\nORの枝にバックアップやフェールセーフを足してANDゲートへ変えられれば、両方同時に壊れない限り事故が起きなくなり、安全性が桁違いに上がるピヨ。",
        "points": [
          "頂上事象を引き起こす最小の原因セット（ミニマルカットセット）を特定し、1点故障で崩れる箇所から優先的に二重化・堅牢化するのが実務の定石です。"
        ]
      }
    ],
    "practice": [
      "重大事故・安全設計の検証：火災・感電・システム全停止など「絶対に避けたい事象」を頂点に置き、==多重防御（AND化）の抜け漏れ==を点検する。",
      "複合トラブルの原因究明：単一原因では再現しない複雑な市場不具合や品質事故で、==発生条件の組合せ==を論理的に整理する。",
      "確率的リスク評価：各基本事象の故障率（MTBF等）を当てはめ、==頂上事象の発生確率==を定量試算して投資判断の根拠にする。"
    ],
    "quizzes": [
      {
        "question": "FMEAと比較したときのFTA（故障の木解析）の特徴として、最も適切な説明はどれですか。",
        "choices": [
          "起きてほしくない重大トラブルを頂点に置き、複数の原因が重なる条件を論理的に分解して探れる",
          "すべての部品リストから出発し、部品一つひとつが壊れたときの影響を表形式で網羅的に書き出す",
          "故障の原因を調べずに、過去の修理時間だけを並べて平均的な復旧スピードを計算する"
        ],
        "answerIndex": 0,
        "explanation": "FTAは頂上事象（重大トラブル）からトップダウンで原因の論理関係（AND・OR）を分解するため、複数要因が重なる複合リスクの特定に強みがあります。"
      }
    ],
    "atlas": [
      {
        "label": "前提・基礎",
        "nodes": [
          {
            "label": "信頼性",
            "termId": "term-009"
          },
          {
            "label": "なぜなぜ分析",
            "termId": "five-whys"
          }
        ]
      },
      {
        "label": "あわせて覚える",
        "nodes": [
          {
            "label": "FTA（故障の木解析）",
            "termId": "term-075"
          },
          {
            "label": "FMEA",
            "termId": "term-074"
          },
          {
            "label": "フェールセーフ",
            "termId": "fail-safe"
          }
        ]
      },
      {
        "label": "応用・統合",
        "nodes": [
          {
            "label": "MTBF",
            "termId": "term-011"
          },
          {
            "label": "MTTR",
            "termId": "term-010"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "BCP",
            "termId": "term-087"
          },
          {
            "label": "レジリエンス",
            "termId": "term-086"
          }
        ]
      }
    ],
    "related": {
      "prerequisites": [
        "term-009",
        "five-whys"
      ],
      "extensions": [
        "term-011",
        "term-010",
        "term-087",
        "term-086"
      ]
    }
  }
};
