export default {
  "id": "population-vs-sample",
  "title": "母集団と標本（サンプリング）",
  "href": "/guides/engineer/population-vs-sample",
  "category": "data",
  "domainId": "data",
  "summary": "大鍋のスープ全体が「母集団」、味見でおたま1杯すくうのが「標本（サンプリング）」。",
  "registeredOn": "2026-12-03",
  "number": 385,
  "unified_group": "記述統計・QC七つ道具",
  "index": {
    "field": "data",
    "theme": "methods",
    "secondary": [],
    "themeTags": [
      "methods"
    ],
    "processTags": [
      "plan"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Population vs Sample"
    ]
  },
  "related": [
    {
      "id": "descriptive-vs-inferential",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "sampling-methods",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "母集団と標本（サンプリング）",
    "english": "Population vs Sample",
    "formalDefinition": "調査や分析で知りたい対象全体の集合を「母集団」、母集団から一部の要素を抜き出した集合を「標本（サンプル）」と呼び、標本を取り出す操作を「サンプリング（標本抽出）」という。",
    "definitionSource": "JIS Z 8101-1（統計―用語及び記号）／統計検定公式テキスト",
    "plainSummary": "大鍋のスープ全体が「母集団」、味見でおたま1杯すくうのが「標本（サンプリング）」。",
    "certifications": [
      { "certId": "toukei-2" },
      { "certId": "qc-kentei" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "population-vs-sample-concept",
      "lead": "母集団と標本の循環構造"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "記述統計と推測統計",
            "href": "/guides/engineer/descriptive-vs-inferential"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "標本抽出法（単純無作為・層別・集落）",
            "href": "/guides/engineer/sampling-methods"
          },
          {
            "label": "抜取検査（準備中）"
          }
        ]
      },
      {
        "label": "発展",
        "nodes": [
          {
            "label": "推定（点推定・区間推定）（準備中）"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：全部調べる（全数調査）ほうが、いつも標本調査より正しいのか？",
        "cueQuestion": "標本なんて一部しか見ないんだから不正確キュ！お金と時間をかけてでも、全部調べる「全数調査」をするのが一番正しいキュ？",
        "questionConclusion": "全数調査が不可能・逆効果な現場は多い",
        "aiAnswer": "もし「電球が何時間で切れるか」や「缶詰の味」を全数調査したら、売る商品が1個も残らなくなってしまうピヨ！\n破壊検査が必要な製品や、1日何万個も流れる大量生産では、そもそも全数調査ができないピヨね。\nしかも無理に全数チェックすると検査員が疲れて見落とし（非標本誤差）が増えることもあり、正しく設計した標本調査の方が高精度なケースも多いピヨよ。",
        "points": [
          "標本調査の必然性：破壊検査・大規模対象・スピード重視の現場では、サンプリングが現実的な唯一解になる。",
          "誤差の質を見極める：標本には抽出誤差があるが、全数調査にも疲労や記入ミスなどの非標本誤差が潜む。"
        ],
        "questionFigure": {
          "asset": "population-vs-sample-q1",
          "alt": "全部調べた方が完璧？"
        },
        "answerFigure": {
          "asset": "population-vs-sample-a1",
          "alt": "売る物が残らない！　破壊検査や大量生産では標本調査が合理的かつ高精度"
        }
      },
      {
        "perspective": "視点2：標本サイズ（n）さえ増やせば、どんな取り方でも母集団に近づくか？",
        "cueQuestion": "標本調査で失敗しないコツは、とにかく数をたくさん集めることキュ！1,000人分も集めれば絶対に母集団と同じになるキュ！",
        "questionConclusion": "偏った取り方は数を増やしても真実に近づかない",
        "aiAnswer": "混ぜずにスープの上澄みだけをおたま10杯すくんでも、底に沈んだ具の味は永遠に分からないピヨ。\n例えば「朝一番の製品だけ1,000個測る」と、昼に機械が温まって寸法がズレる現象を見落としてしまうピヨね。\n数を増やすと「偶然のブレ（抽出誤差）」は小さくなるけど、「取り方の偏り（バイアス）」は1万個集めても消えないピヨよ。",
        "points": [
          "抽出誤差とバイアスの区別：サンプル数 $n$ を増やして減らせるのは偶然のブレだけであり、系統的な偏りは消えない。",
          "代表性の確保：母集団の縮図になるよう、時間・場所・層に偏りのないサンプリング手順を先に設計する。"
        ],
        "questionFigure": {
          "asset": "population-vs-sample-q2",
          "alt": "1,000個あれば安心？"
        },
        "answerFigure": {
          "asset": "population-vs-sample-a2",
          "alt": "ズレたまま密集するだけ！　数（n）を増やす前に「偏りのない抽出」を設計する"
        }
      }
    ],
    "quizzes": [
      {
        "question": "製造現場で「全数調査」ではなく「標本調査」が選ばれる典型的な理由はどれか？",
        "choices": [
          "標本調査の方が抽出誤差を完全にゼロにできるから",
          "破壊検査や大量生産では全数の測定が物理的・経済的に困難だから",
          "標本調査では母集団の範囲を事前に定義する必要がないから"
        ],
        "answerIndex": 1,
        "explanation": "強度試験や寿命試験などの破壊検査、あるいは膨大な生産ロットの迅速な判定では全数調査が成り立たないため、標本調査が不可欠です。"
      },
      {
        "question": "偏りのある方法（例：特定の時間帯の製品のみ）で標本数を10倍に増やした場合に起こる現象はどれか？",
        "choices": [
          "取り方の偏り（バイアス）は残ったまま、誤った値の周りにデータが集中する",
          "標本数が十分に大きいため、取り方の偏り（バイアス）も自動的に打ち消される",
          "母集団の真の平均値と標本平均が完全に一致する"
        ],
        "answerIndex": 0,
        "explanation": "サンプル数を増やすと偶然によるバラつき（標準誤差）は小さくなりますが、サンプリング方法自体の偏り（選択バイアス）は解消されません。"
      }
    ],
    "related": {
      "prerequisites": [
        "descriptive-vs-inferential"
      ],
      "extensions": [
        "sampling-methods"
      ]
    }
  }
};
