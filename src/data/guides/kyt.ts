export default {
  "id": "kyt",
  "title": "KYT（危険予知訓練）と指差呼称",
  "href": "/guides/engineer/kyt",
  "category": "csr",
  "domainId": "csr",
  "secondaryDomains": ["production"],
  "registeredOn": "2026-12-07",
  "number": 446,
  "summary": "作業の前に「もしここで滑ったら？」「指を挟んだら？」と先回りして危険を想像するのがKYT、現場で「スイッチ切、ヨシ！」と指差し＋声出しで脳を目覚めさせるのが指差呼称。",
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
      "Hazard Prediction Training (KYT)"
    ]
  },
  "related": [
    {
      "id": "hiyari-hatto",
      "role": "prerequisite",
      "reason": "前提"
    },
    {
      "id": "heinrichs-law",
      "role": "companion",
      "reason": "対比・関連"
    },
    {
      "id": "ohs-management",
      "role": "companion",
      "reason": "対比・関連"
    }
  ],
  "platform": {
    "term": "KYT（危険予知訓練）と指差呼称",
    "english": "Hazard Prediction Training (KYT)",
    "formalDefinition": "作業を始める前にイラストや現場写真を見ながら「どんな危険が潜んでいるか」をグループで話し合って対策を共有するKYT（危険予知訓練）と、確認対象を指で差し声に出して確認することでヒューマンエラーを大幅に減らす指差呼称を組み合わせた安全活動。",
    "definitionSource": "中央労働災害防止協会（中災防）「ゼロ災運動・KYT基礎4ラウンド法」・鉄道総合技術研究所の指差呼称エラー低減研究に基づく。",
    "plainSummary": "作業の前に「もしここで滑ったら？」「指を挟んだら？」と先回りして危険を想像するのがKYT、現場で「スイッチ切、ヨシ！」と指差し＋声出しで脳を目覚めさせるのが指差呼称。慣れやうっかりによるミスを強力に防ぎます。",
    "certifications": [
      { "certId": "biz-career-production" }
    ],
    "diagram": {
      "kind": "illustration",
      "asset": "kyt-concept",
      "lead": "KYT（危険予知訓練）と指差呼称"
    },
    "atlas": [
      {
        "label": "前提",
        "nodes": [
          {
            "label": "ヒヤリハット活動",
            "href": "/guides/engineer/hiyari-hatto"
          }
        ]
      },
      {
        "label": "対比・関連",
        "nodes": [
          {
            "label": "ハインリッヒの法則（1:29:300）",
            "href": "/guides/engineer/heinrichs-law"
          },
          {
            "label": "ポカヨケ（将来接続予定）"
          },
          {
            "label": "労働安全衛生マネジメント（ISO 45001）",
            "href": "/guides/engineer/ohs-management"
          }
        ]
      }
    ],
    "dialogue": [
      {
        "perspective": "視点1：「ベテランだから見ればわかる（指差呼称は恥ずかしい）」の罠",
        "cueQuestion": "毎日同じ作業をしてるベテランなんだから、わざわざ指を差して声に出すなんて恥ずかしいし、目で見るだけで十分でしょ？",
        "aiAnswer": "慣れた作業ほど脳が自動運転（思い込み）に入って、見ているのに見えていない『うっかりミス』が起きやすいんだ。指を差して声を出し自分の耳で聞く『指差呼称』は、視覚・動作・発声・聴覚を同時に使うから、脳の意識レベルを強制的に切り替えてエラー率を数分の1に減らせるんだよ。",
        "questionConclusion": "慣れた作業ほど『見落とし』が起きる",
        "points": [
          "人は慣れた作業ほど無意識の思い込み（自動化）に陥りやすく、目視だけの確認は見落としが起きやすい。",
          "指差呼称は、視覚・運動・発声・聴覚を連動させることで意識を集中させ、ヒューマンエラーを科学的に低減する。"
        ],
        "questionFigure": {
          "asset": "kyt-q1",
          "alt": "見慣れてるから目視だけでOK！"
        },
        "answerFigure": {
          "asset": "kyt-a1",
          "alt": "目・指・声・耳の4重チェック！　五感連動で脳の自動運転を断つ"
        }
      },
      {
        "perspective": "視点2：「気をつけて作業しよう！」はKYTの目標として失格",
        "cueQuestion": "今日のKYTの行動目標は『足元に十分注意して安全第一で作業しよう、ヨシ！』に決めたよ。これでバッチリだよね？",
        "aiAnswer": "『十分注意する』は具体行動じゃないから、現場に入った瞬間に忘れちゃうよ！KYTの4ラウンドでは、『通路の台車を所定枠へ戻してから運ぶ、ヨシ！』のように、誰が聞いても同じ動きができる『具体的な1アクション』に絞り込むのがポイントなんだ。",
        "questionConclusion": "抽象的なスローガンでは行動が変わらない",
        "points": [
          "KYT基礎4ラウンド（現状把握→本質追求→対策樹立→目標設定）は、危険を洗い出すだけでなく重点を絞って具体行動へ落とす訓練。",
          "行動目標は「気をつける」などの精神論を避け、「何を・どう確認して・どう動くか」を明確にする。"
        ],
        "questionFigure": {
          "asset": "kyt-q2",
          "alt": "とにかく気をつければOK！"
        },
        "answerFigure": {
          "asset": "kyt-a2",
          "alt": "今すぐできる具体行動に絞る！　KYT目標は具体的な1アクションで"
        }
      }
    ],
    "quizzes": [
      {
        "question": "KYT（危険予知訓練）の基礎4ラウンド法において、4R（目標設定）で掲げる行動目標として最も適切なものはどれか。",
        "choices": [
          "電源ブレーカーの切表示を指差呼称し、施錠してから点検を開始する",
          "各自がプロ意識を持ち、普段以上に十分注意して安全第一で作業する",
          "過去の災害事例を100件すべて暗記し、危険を感じたら作業を中止する"
        ],
        "answerIndex": 0,
        "explanation": "KYTの行動目標は「十分注意する」といった抽象的なスローガンではなく、現場でそのまま実行・確認できる具体的な行動に落とし込むことが重要です。"
      },
      {
        "question": "指差呼称が、単なる目視確認に比べてヒューマンエラーを大幅に減らせる主な理由として適切なものはどれか。",
        "choices": [
          "見る・指す・声を出す・聞くという複数の感覚と動作を連動させ、意識レベルを高めるため",
          "作業スピードを極端に遅くすることで、1日あたりの生産数量を減らせるため",
          "声の大きさを競い合うことで、作業者同士の体力を強化できるため"
        ],
        "answerIndex": 0,
        "explanation": "指差呼称は視覚だけでなく腕の動作・発声・聴覚を同時に使うことで、慣れによる脳の自動運転（思い込み）を断ち、確認精度を飛躍的に高めます。"
      }
    ],
    "related": {
      "prerequisites": [
        "hiyari-hatto"
      ],
      "extensions": [
        "heinrichs-law",
        "ohs-management"
      ]
    }
  }
};
