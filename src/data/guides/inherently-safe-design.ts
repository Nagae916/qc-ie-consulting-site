export default {
  "id": "inherently-safe-design",
  "title": "本質安全設計（3ステップメソッド）",
  "href": "/guides/engineer/inherently-safe-design",
  "category": "csr",
  "domainId": "csr",
  "registeredOn": "2026-12-09",
  "number": 448,
  "summary": "「触ると危ないから警告シールを貼ろう」ではなく、「そもそも触っても絶対にケガしない形や力に設計し直す」のが本質安全。",
  "unified_group": "労働安全衛生・人・働き方",
  "index": {
    "field": "quality",
    "theme": "qms",
    "secondary": [],
    "themeTags": [
      "risk"
    ],
    "processTags": [
      "design"
    ],
    "level": "基礎",
    "tier": "extended",
    "aliases": [
      "Inherently Safe Design"
    ]
  },
  "related": [
    {
      "id": "safety-risk-assessment",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "ohs-management",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "本質安全設計（3ステップメソッド）",
    "english": "Inherently Safe Design",
    "formalDefinition": "機械や設備の設計段階において、人の注意力や保護具に頼る前に危険源そのものを除去・低減する「本質的安全設計方策」を最優先とし、残ったリスクに対して安全防護（ステップ2）、使用上の情報提供（ステップ3）の順に段階的に安全を作り込む国際標準の安全設計手法（ISO 12100）。",
    "definitionSource": "ISO 12100（JIS B 9700：機械類の安全性−設計のための一般原則）・技術士（経営工学部門）・ビジネス・キャリア検定に基づく。",
    "plainSummary": "「触ると危ないから警告シールを貼ろう」ではなく、「そもそも触っても絶対にケガしない形や力に設計し直す」のが本質安全。ISO 12100で定められた3ステップの順番（①設計で消す → ②カバーで防ぐ → ③警告で伝える）を守ることで、うっかりミスが起きても大事故を防げます。",
    "certifications": [
      { "certId": "pe-ie" },
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "inherently-safe-design-concept",
      "lead": "本質安全設計（3ステップメソッド）"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "労働安全リスクアセスメント",
            "termId": "safety-risk-assessment"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "フェイルセーフ",
            "termId": "fail-safe"
          },
          {
            "label": "フールプルーフ",
            "termId": "fool-proof"
          },
          {
            "label": "製品安全（消費生活用製品安全法・PSC）",
            "termId": "product-safety-psc"
          },
          {
            "label": "労働安全衛生マネジメント（ISO 45001）",
            "termId": "ohs-management"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「警告ラベルを貼ったから設計者の責任は果たした」の罠",
        "cueQuestion": "機械の隙間が危ないけど、設計を直すとお金がかかるから『手を入れるな！危険！』って赤い警告シールを大きく貼っておけば安全設計は完了でしょ？",
        "aiAnswer": "ISO 12100の3ステップメソッドでは『ステップ1（本質安全）やステップ2（安全防護）で防げるリスクを、ステップ3（警告シールや取説）で代用してはならない』と厳しく禁じているんだよ！まず指が入らない隙間寸法に変えたり、挟まれてもケガしない力に抑えたりするのが設計者の本来の仕事なんだ。",
        "questionConclusion": "警告シールで設計不足は隠せない",
        "points": [
          "3ステップメソッドは単なる選択肢ではなく、①本質安全 → ②安全防護 → ③使用上の情報という厳格な適用順序のルール。",
          "設計やガードで防げるはずの危険を、警告ラベルやマニュアルの注意書き（ステップ3）だけで済ませることは安全設計の原則に反する。"
        ],
        "questionFigure": {
          "asset": "inherently-safe-design-q1",
          "alt": "大きく警告を書いたから自己責任！"
        },
        "answerFigure": {
          "asset": "inherently-safe-design-a1",
          "alt": "まず設計で危険そのものを消す！　STEP 1・2を飛ばしてSTEP 3へ逃げない"
        }
      },
      {
        "perspective": "視点2：「人がミスしても・機械が壊れても安全側へ倒す」思想",
        "cueQuestion": "でも現場の作業者がマニュアル違反をして、わざと変な触り方をしたら設計側はどうしようもないんじゃないの？",
        "aiAnswer": "本質安全設計では『合理的に予見可能な誤使用（急いだときの近道やうっかり操作）』まで最初から織り込むんだ！例えばプレス機なら片手が入らない『両手同時押しボタン（フールプルーフ）』にしたり、停電や断線時に自動でブレーキがかかる『フェイルセーフ』を組み込むことで、人のミスも機械の故障も大事故にさせないんだよ。",
        "questionConclusion": "人は急ぐと必ず近道・誤操作をする",
        "points": [
          "機械安全では「正しい使い方」だけでなく、現場で起こり得る「合理的に予見可能な誤使用」まで想定して設計する。",
          "フールプルーフ（誤操作防止）やフェイルセーフ（故障時安全側停止）を組み合わせることで、ヒューマンエラーや設備故障が重大災害に直結するのを防ぐ。"
        ],
        "questionFigure": {
          "asset": "inherently-safe-design-q2",
          "alt": "マニュアル通りなら安全なのに…"
        },
        "answerFigure": {
          "asset": "inherently-safe-design-a2",
          "alt": "うっかり操作も故障も安全側へ着地！　予見可能な誤使用まで設計で吸収"
        }
      }
    ],
    "quizzes": [
      {
        "question": "ISO 12100（JIS B 9700）で定められた「3ステップメソッド」の正しい適用順序はどれか。",
        "choices": [
          "本質的安全設計方策 → 安全防護・付加保護方策 → 使用上の情報提供",
          "使用上の情報提供 → 安全防護・付加保護方策 → 本質的安全設計方策",
          "安全防護・付加保護方策 → 使用上の情報提供 → 本質的安全設計方策"
        ],
        "answerIndex": 0,
        "explanation": "まず設計段階で危険源そのものを除去・低減（本質安全）し、残ったリスクにガード等の安全防護を施し、最後にどうしても残る残留リスクを使用上の情報（警告・取説）で伝えます。"
      },
      {
        "question": "本質安全設計の考え方にもとづく対策の具体例として、最も適切なものはどれか。",
        "choices": [
          "鋭利な部品の角を丸めて指が入らない隙間寸法に見直し、有害な洗浄剤を無害な水系洗浄剤へ変更する",
          "危険な回転部はそのままむき出しにし、作業場の壁に大きな安全スローガンを掲示する",
          "機械の取扱説明書の最後のページに小さな文字で注意書きだけを追加する"
        ],
        "answerIndex": 0,
        "explanation": "形状変更・寸法制約・低エネルギー化・無害材料への代替など、危険源そのものをなくす・弱める工夫がステップ1の本質的安全設計方策に当たります。"
      }
    ],
    "related": {
      "prerequisites": [
        "safety-risk-assessment"
      ],
      "extensions": [
        "ohs-management"
      ]
    }
  }
};
